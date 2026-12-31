#!/bin/bash
# Runs statenet-server commands on the core machine, as root, through Session Manager (infra/aws/host-task.mjs): a host
# task such as `org grant` or `assets load` saves through the aggregate, which it reaches through the core's relay as
# a node of its own. Runs the current release, with the files of s3://<bucket>/tasks/<name>.tgz at /data when given.
# Tasks run one at a time: one started while another runs, or during a deploy, waits for it.
#   task.sh <name> <has data: 0|1> <base64 of one command per line>
set -euo pipefail
. /etc/magnetic/host.env
NAME="$1" HAS_DATA="$2" COMMANDS="$3"
export HOME=/root
exec 9>/tmp/host-task.lock
echo "waiting for the host" >&2
flock 9

DATA=/var/lib/magnetic/tasks/$NAME
mkdir -p "$DATA"
trap 'rm -rf "$DATA"' EXIT
if [ "$HAS_DATA" = 1 ]; then
    aws s3 cp --quiet --region "$HOME_REGION" "s3://$BUCKET/tasks/$NAME.tgz" - | tar -xz -C "$DATA"
    aws s3 rm --quiet --region "$HOME_REGION" "s3://$BUCKET/tasks/$NAME.tgz"
fi
chown -R magnetic:magnetic "$DATA"

status=0
index=0
while IFS= read -r line; do
    [ -n "$line" ] || continue
    index=$((index + 1))
    echo "== $line"
    # Its own node in a group of its own, so the edges do not link to it; a heap of 1100 MB (a pack of 10,000 files
    # outgrew Node's default). Only the command's own lines and errors are kept, so the output stays short
    read -r -a words <<<"$line"
    systemd-run --quiet --wait --pipe --collect --unit "magnetic-task-$NAME-$index" --uid magnetic --gid magnetic \
        -p WorkingDirectory=/var/lib/magnetic -p EnvironmentFile=/etc/magnetic/magnetic.env -p EnvironmentFile=/etc/magnetic/app.env \
        -p BindReadOnlyPaths="$DATA:/data" -p MemoryMax=1400M \
        -E NODE_OPTIONS=--max-old-space-size=1100 -E EDGE_NODE_ID="host-task-$NAME" -E EDGE_GROUP=host-task \
        -E EDGE_MESH_PORT=4330 -E EDGE_MESH_HOST=127.0.0.1 -E EDGE_MESH_URL=ws://127.0.0.1:4330 -E EDGE_RELAYS=ws://127.0.0.1:4320 \
        /opt/magnetic/current/bin/node /opt/magnetic/current/punyts/statenet-server/dist/cli.js "${words[@]}" 2>&1 \
        | tee -a /var/log/magnetic/task.log | { grep -vE '"level":"info"|\] info ' || true; } || status=1
done < <(base64 -d <<<"$COMMANDS")
exit $status
