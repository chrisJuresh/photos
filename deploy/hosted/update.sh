#!/bin/sh
# Runs the last release of `main`, or the one before it if that does not come up. cron starts
# it every two minutes on the server, and `python -m photolib.publish site` once, with `now`:
# that also applies a changed compose.yml, and tries again a release that failed.
#
# Only the image comes from GitHub by itself. compose.yml says what the container may reach on
# the server, so it and this file change only when the owner sends them.
set -eu
umask 077
now=${1:-}
cd "$(dirname "$0")"

exec 9>../update.lock
if [ "$now" ]; then flock 9; else flock -n 9 || exit 0; fi

released=ghcr.io/chrisjuresh/photos-gallery:main
id() { docker image inspect --format '{{.Id}}' "$1" 2>/dev/null || true; }

docker pull --quiet "$released" >/dev/null
new=$(id "$released")
old=$(id gallery:local)
if [ ! "$now" ]; then
    [ "$new" != "$old" ] || exit 0
    [ "$new" != "$(cat ../refused 2>/dev/null)" ] || exit 0
fi

docker tag "$released" gallery:local
if docker compose up -d --wait --wait-timeout 120; then
    rm -f ../refused
    echo "running $new"
    # Whatever no longer has a name, of this image's alone.
    docker image prune --force --filter label=org.opencontainers.image.source=https://github.com/chrisJuresh/photos >/dev/null
    exit 0
fi

echo "$new" >../refused
[ "$old" ] && [ "$old" != "$new" ] || { echo "$new did not come up" >&2; exit 1; }
docker tag "$old" gallery:local
docker compose up -d --wait --wait-timeout 120
echo "$new did not come up; still running $old" >&2
exit 1
