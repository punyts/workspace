#!/bin/bash
# Starts an edge machine, as root, from its user data once the release is in /opt/magnetic/releases/<tag>
# (docs/design/magnetic-hosting-vms.md). Every edge is made new from the release /magnetic/release names: a deploy
# replaces the machines (an instance refresh) and never changes one in place.
#   edge-start.sh <tag>
. "$(dirname "$0")/common.sh"
mkdir -p /var/log/magnetic
exec >> /var/log/magnetic/deploy.log 2>&1
echo "== edge $TAG $(date -u +%FT%TZ)"

prepare_host
# The system libraries of the agent's headless Chromium, which the release carries in ms-playwright
"$NODE" "$RELEASE/punyts/node_modules/playwright-core/cli.js" install-deps chromium
install_release
write_env

INSTANCE_ID=$(imds instance-id)
ADDRESS=$(imds local-ipv4)
# The seeds are installed by the home region's edges, which the deploy refreshes first: an edge far from the database
# would take most of an hour offering every seed release to it, one round trip each
SEEDS=on
[ "$REGION" = "$HOME_REGION" ] || SEEDS=off
cat > /etc/magnetic/edge.env <<EOF
EDGE_HOST=0.0.0.0
EDGE_PORT=4300
EDGE_RUNTIME_PORT=4301
EDGE_NODE_ID=edge-$REGION-$INSTANCE_ID
EDGE_REGION=$REGION
EDGE_GROUP=magnetic
EDGE_MESH_PORT=4310
EDGE_MESH_HOST=0.0.0.0
EDGE_MESH_URL=ws://$ADDRESS:4310
EDGE_RELAYS=ws://127.0.0.1:4320
EDGE_SEEDS=$SEEDS
NODE_OPTIONS=--max-old-space-size=2560
EOF
# The relay beside the edge: on loopback, linked up to the core's relay
RELAY_ID="relay-$REGION-$INSTANCE_ID"
cat > /etc/magnetic/relay.env <<EOF
STATENET_NODE_ID=$RELAY_ID
STATENET_REGION=$REGION
STATENET_PARENTS=ws://$CORE_ADDRESS:4320
STATENET_HOST=127.0.0.1
STATENET_MESH_PORT=4320
STATENET_CLIENT_PORT=4321
STATENET_NODE_KEY_FILE=/var/lib/magnetic/certs/$RELAY_ID.key.json
STATENET_NODE_CERTIFICATE_FILE=/var/lib/magnetic/certs/$RELAY_ID.certificate
STATENET_AUTHORITY_PUBLIC_KEY_FILE=/var/lib/magnetic/certs/$RELAY_ID.authority
RELAY_URL=ws://127.0.0.1:4320
EOF
systemctl enable magnetic-relay-certificate magnetic-relay magnetic-edge
systemctl start magnetic-edge
prune_releases
echo "== edge started: edge-$REGION-$INSTANCE_ID"
