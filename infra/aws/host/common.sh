#!/bin/bash
# Sourced by edge-start.sh and core-deploy.sh, as root, with the release's tag as $1. /etc/magnetic/host.env, written
# by the machine's user data, names its role, region, the database, the secrets and the host names. No secret is
# printed or put on a command line: the env files are 0600 root, and systemd reads them for the services.
set -euo pipefail
. /etc/magnetic/host.env
TAG="$1"
RELEASE="/opt/magnetic/releases/$TAG"
HOST_DIR="$RELEASE/punyts/infra/aws/host"
NODE="$RELEASE/bin/node"
CLI="$RELEASE/punyts/statenet-server/dist/cli.js"
export HOME=/root
umask 077

secret() { aws secretsmanager get-secret-value --region "$HOME_REGION" --secret-id "$1" --query SecretString --output text; }
param() { aws ssm get-parameter --region "$PARAM_REGION" --name "$1" --with-decryption --query Parameter.Value --output text; }
uri() { jq -rn --arg v "$1" '$v|@uri'; }
imds() {
    local token
    token=$(curl -fsS -X PUT http://169.254.169.254/latest/api/token -H 'X-aws-ec2-metadata-token-ttl-seconds: 60')
    curl -fsS -H "X-aws-ec2-metadata-token: $token" "http://169.254.169.254/latest/meta-data/$1"
}

# The user the services run as, their folders, swap, the RDS certificate authority, logs to CloudWatch
prepare_host() {
    id magnetic >/dev/null 2>&1 || useradd --system --home-dir /var/lib/magnetic --shell /usr/sbin/nologin magnetic
    install -d -o magnetic -g magnetic -m 0750 /var/lib/magnetic /var/lib/magnetic/certs /var/lib/magnetic/models /var/lib/magnetic/data
    install -d -o root -g root -m 0755 /var/log/magnetic /etc/magnetic
    if [ ! -e /swapfile ]; then
        fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
        echo '/swapfile none swap sw 0 0' >> /etc/fstab
    fi
    curl -fsS -o /etc/magnetic/rds-ca.pem "https://truststore.pki.rds.amazonaws.com/$HOME_REGION/$HOME_REGION-bundle.pem"
    chmod 0644 /etc/magnetic/rds-ca.pem
    install -m 0644 "$HOST_DIR/logrotate.conf" /etc/logrotate.d/magnetic
    if [ ! -x /opt/aws/amazon-cloudwatch-agent/bin/amazon-cloudwatch-agent-ctl ]; then
        curl -fsS -o /tmp/cloudwatch-agent.deb https://amazoncloudwatch-agent.s3.amazonaws.com/ubuntu/amd64/latest/amazon-cloudwatch-agent.deb
        dpkg -i /tmp/cloudwatch-agent.deb
        rm -f /tmp/cloudwatch-agent.deb
    fi
    /opt/aws/amazon-cloudwatch-agent/bin/amazon-cloudwatch-agent-ctl -a fetch-config -m ec2 -s -c "file:$HOST_DIR/cloudwatch-agent.json"
}

# /etc/magnetic/magnetic.env (what every service of the release reads) and the database URL of each role
write_env() {
    local key app_pass linkedin_id linkedin_secret anthropic stripe_key stripe_webhook vapid_public vapid_private
    key=$(secret "$SECRET_KEY_ARN")
    app_pass=$(secret "$APP_SECRET_ARN")
    linkedin_id=$(param /magnetic/linkedin-client-id)
    linkedin_secret=$(param /magnetic/linkedin-client-secret)
    anthropic=$(param /magnetic/anthropic-api-key)
    # Buying agent use after the allowance (docs/design/magnetic-payments.md): on only once both parameters are there
    stripe_key=$(param /magnetic/stripe-secret-key 2>/dev/null || true)
    stripe_webhook=$(param /magnetic/stripe-webhook-secret 2>/dev/null || true)
    # Web Push of notices (docs/design/communication.md): on only once both keys are there (statenet-server vapid-keys)
    vapid_public=$(param /magnetic/vapid-public-key 2>/dev/null || true)
    vapid_private=$(param /magnetic/vapid-private-key 2>/dev/null || true)
    cat > /etc/magnetic/magnetic.env <<EOF
NODE_ENV=production
NODE_EXTRA_CA_CERTS=/etc/magnetic/rds-ca.pem
PLAYWRIGHT_BROWSERS_PATH=/opt/magnetic/current/ms-playwright
HOME=/var/lib/magnetic
EDGE_PRODUCT=/opt/magnetic/current/punyts/magnetic
EDGE_DATA_DIR=/var/lib/magnetic/data
EDGE_MODEL_CACHE=/var/lib/magnetic/models
EDGE_EMBEDDING=local
EDGE_SECRET_KEY='$key'
EDGE_PUBLIC_ORIGIN='https://$HOST_NAME'
EDGE_RUNTIME_ORIGIN='https://$RUNTIME_HOST_NAME'
EDGE_STARTER=showcase
EDGE_RECORD_BUCKET='$BUCKET'
EDGE_RECORD_REGION='$HOME_REGION'
EDGE_LINKEDIN_CLIENT_ID='$linkedin_id'
EDGE_LINKEDIN_CLIENT_SECRET='$linkedin_secret'
EDGE_LINKEDIN_PKCE=false
ANTHROPIC_API_KEY='$anthropic'
EDGE_DAILY_BUDGET=off
EDGE_MONTHLY_BUDGET=550
EDGE_INTERNAL_ORG=geekshake
EDGE_INTERNAL_BUDGET=50
EDGE_AGENT_WEB=search
EDGE_ADMIN_EMAILS='$ADMIN_EMAILS'
EDGE_MAIL_FROM='magnetic@$MAIL_DOMAIN'
EDGE_MAIL_REGION='$HOME_REGION'
EDGE_MAIL_SERVICE=Magnetic
PUNYTS_REPORT=statenet.edge.signin
EOF
    if [ -n "$stripe_key" ] && [ -n "$stripe_webhook" ]; then
        printf "EDGE_STRIPE_SECRET_KEY='%s'\nEDGE_STRIPE_WEBHOOK_SECRET='%s'\n" "$stripe_key" "$stripe_webhook" >> /etc/magnetic/magnetic.env
    fi
    if [ -n "$vapid_public" ] && [ -n "$vapid_private" ]; then
        printf "EDGE_VAPID_PUBLIC_KEY='%s'\nEDGE_VAPID_PRIVATE_KEY='%s'\nEDGE_VAPID_SUBJECT='mailto:magnetic@%s'\n" "$vapid_public" "$vapid_private" "$MAIL_DOMAIN" >> /etc/magnetic/magnetic.env
    fi
    printf "EDGE_DATABASE_URL='postgres://magnetic_app:%s@%s:5432/magnetic?sslmode=verify-full'\n" "$(uri "$app_pass")" "$DB_HOST" > /etc/magnetic/app.env
}

# The release's units, and /opt/magnetic/current pointing at it
install_release() {
    install -m 0644 "$HOST_DIR"/systemd/*.service /etc/systemd/system/
    ln -sfn "$RELEASE" /opt/magnetic/current.next
    mv -T /opt/magnetic/current.next /opt/magnetic/current
    systemctl daemon-reload
}

# Every release but the current one goes
prune_releases() {
    local current
    current=$(readlink -f /opt/magnetic/current)
    for dir in /opt/magnetic/releases/*; do
        [ "$(readlink -f "$dir")" = "$current" ] || rm -rf "$dir"
    done
}
