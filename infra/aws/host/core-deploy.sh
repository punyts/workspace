#!/bin/bash
# Deploys a release on the core machine, as root, through Session Manager (infra/aws/deploy.mjs downloads the release
# to /opt/magnetic/releases/<tag> first): makes sure the database has its extensions and the magnetic_app and
# magnetic_aggregate roles, migrates as the owner on the new release, switches to it, and restarts the aggregate and the core's relay on the release.
#   core-deploy.sh <tag>
#   RESET_DATABASE=1 core-deploy.sh <tag>   (drops the database and makes it again, empty: everything in it is lost)
. "$(dirname "$0")/common.sh"

# The lock host tasks take (task.sh): a deploy waits for a running task, whose saves go through the aggregate it
# restarts, and a task started during the deploy waits for it
exec 9>/tmp/host-task.lock
echo "== waiting for the host's tasks"
flock 9

echo "== the host"
prepare_host
echo "== env files"
write_env
MASTER_JSON=$(secret "$MASTER_SECRET_ARN")
MASTER_USER=$(jq -r .username <<<"$MASTER_JSON")
MASTER_PASS=$(jq -r .password <<<"$MASTER_JSON")
APP_PASS=$(secret "$APP_SECRET_ARN")
AGGREGATE_PASS=$(secret "$AGGREGATE_SECRET_ARN")
ADDRESS=$(imds local-ipv4)
printf "EDGE_DATABASE_URL='postgres://magnetic_aggregate:%s@%s:5432/magnetic?sslmode=verify-full'\nEDGE_NODE_ID=aggregate-1\nEDGE_MESH_PORT=4310\nEDGE_MESH_HOST=127.0.0.1\nEDGE_MESH_URL=ws://127.0.0.1:4310\nNODE_OPTIONS=--max-old-space-size=768\n" "$(uri "$AGGREGATE_PASS")" "$DB_HOST" > /etc/magnetic/aggregate.env
# The core's relay: the edges' relays link up to it over the VPC and its peering; it links up to the aggregate
cat > /etc/magnetic/relay.env <<EOF
STATENET_NODE_ID=relay-core
STATENET_REGION=$REGION
STATENET_PARENTS=ws://127.0.0.1:4310
STATENET_HOST=0.0.0.0
STATENET_MESH_PORT=4320
STATENET_CLIENT_PORT=4321
STATENET_NODE_KEY_FILE=/var/lib/magnetic/certs/relay-core.key.json
STATENET_NODE_CERTIFICATE_FILE=/var/lib/magnetic/certs/relay-core.certificate
STATENET_AUTHORITY_PUBLIC_KEY_FILE=/var/lib/magnetic/certs/relay-core.authority
RELAY_URL=ws://$ADDRESS:4320
EOF

export PGPASSWORD="$MASTER_PASS" PGSSLMODE=verify-full PGSSLROOTCERT=/etc/magnetic/rds-ca.pem APP_PASS AGGREGATE_PASS
if [ "${RESET_DATABASE:-}" = 1 ]; then
    echo "== RESET: dropping and making the magnetic database again"
    systemctl stop magnetic-relay magnetic-aggregate || true
    psql -h "$DB_HOST" -U "$MASTER_USER" -d postgres -v ON_ERROR_STOP=1 -q <<'SQL'
DROP DATABASE IF EXISTS magnetic WITH (FORCE);
CREATE DATABASE magnetic;
SQL
fi

# The edges connect as magnetic_app, which only reads people's state; the aggregate as magnetic_aggregate, which
# writes it (docs/design/statenet-network.md, S11). migrate --app-role and --aggregate-role grant them their tables
echo "== extensions and the magnetic_app and magnetic_aggregate roles"
psql -h "$DB_HOST" -U "$MASTER_USER" -d magnetic -v ON_ERROR_STOP=1 -q <<'SQL'
CREATE EXTENSION IF NOT EXISTS vector;
CREATE EXTENSION IF NOT EXISTS ltree;
\getenv app_pass APP_PASS
SELECT format('CREATE ROLE magnetic_app LOGIN PASSWORD %L NOSUPERUSER NOBYPASSRLS NOCREATEDB NOCREATEROLE', :'app_pass') WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'magnetic_app') \gexec
SELECT format('ALTER ROLE magnetic_app PASSWORD %L', :'app_pass') \gexec
\getenv aggregate_pass AGGREGATE_PASS
SELECT format('CREATE ROLE magnetic_aggregate LOGIN PASSWORD %L NOSUPERUSER NOBYPASSRLS NOCREATEDB NOCREATEROLE', :'aggregate_pass') WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'magnetic_aggregate') \gexec
SELECT format('ALTER ROLE magnetic_aggregate PASSWORD %L', :'aggregate_pass') \gexec
SQL
unset PGPASSWORD

echo "== migrate"
printf "EDGE_DATABASE_URL='postgres://%s:%s@%s:5432/magnetic?sslmode=verify-full'\n" "$(uri "$MASTER_USER")" "$(uri "$MASTER_PASS")" "$DB_HOST" > /etc/magnetic/owner.env
trap 'rm -f /etc/magnetic/owner.env' EXIT
systemd-run --quiet --wait --pipe --collect --unit "magnetic-migrate-$TAG" --uid magnetic --gid magnetic \
    -p WorkingDirectory=/var/lib/magnetic -p EnvironmentFile=/etc/magnetic/magnetic.env -p EnvironmentFile=/etc/magnetic/owner.env \
    -p MemoryMax=1200M -E NODE_OPTIONS=--max-old-space-size=1000 -E EDGE_PRODUCT="$RELEASE/punyts/magnetic" \
    "$NODE" "$CLI" migrate --app-role magnetic_app --aggregate-role magnetic_aggregate 2>&1 | tee -a /var/log/magnetic/deploy.log | tail -5
rm -f /etc/magnetic/owner.env

echo "== the release"
install_release

echo "== the aggregate and the core's relay"
systemctl enable magnetic-relay-certificate magnetic-aggregate magnetic-relay
systemctl restart magnetic-relay-certificate
systemctl restart magnetic-aggregate magnetic-relay
prune_releases
for unit in magnetic-aggregate magnetic-relay; do echo "$unit: $(systemctl is-active "$unit")"; done
