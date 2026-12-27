#!/bin/sh
# From a checkout where `pnpm build-data` and `pnpm build-site` have run: sh deploy/server/deploy.sh shelf@<server>
#
# Copies the code, out/site.db and out/site-assets/ to a new folder under /srv/shelf/releases, installs the
# dependencies there, points /srv/shelf/current at it and restarts the site's processes one at a time, asking
# each for /healthz. If one does not answer with the new build, `current` goes back to the release before and
# the processes are restarted on that. The last three releases are kept.
set -eu

target="${1:-}"
if [ -z "$target" ]; then echo "usage: sh deploy/server/deploy.sh <user@server>" >&2; exit 1; fi
cd "$(dirname "$0")/../.."
for f in out/site.db out/site-assets out/d1/build.json; do
  if [ ! -e "$f" ]; then echo "$f is missing: run pnpm build-data and pnpm build-site first" >&2; exit 1; fi
done
build="$(sed -n 's/.*"buildId" *: *"\([0-9a-f]*\)".*/\1/p' out/d1/build.json | head -n 1)"
case "$build" in
  '' | *[!0-9a-f]*) echo "no build id in out/d1/build.json" >&2; exit 1 ;;
esac
release="/srv/shelf/releases/$build"
ssh_do() { ssh -o BatchMode=yes "$target" "$@"; }

echo "Copying release $build to $target"
ssh_do "mkdir -p '$release/out'"
# The files the server runs, and nothing of the pipeline's working data (out/private, out/*.jsonl, .cache).
rsync -az --delete package.json pnpm-lock.yaml tsconfig.json src "$target:$release/"
rsync -az --delete out/site.db out/site-assets "$target:$release/out/"

# The remote half reads the build id as its first argument; nothing else of this computer is in it.
ssh_do sh -s -- "$build" <<'REMOTE'
set -eu
build="$1"
release="/srv/shelf/releases/$build"
cd "$release"
pnpm install --prod --frozen-lockfile --silent
previous="$(readlink /srv/shelf/current 2>/dev/null || true)"
ports="$(cat /etc/shelf/ports)"

switch_to() {
  ln -sfn "$1" /srv/shelf/current.new
  mv -T /srv/shelf/current.new /srv/shelf/current
}
# Restart one process and wait until it answers /healthz with the build that is wanted.
restart() {
  sudo /usr/bin/systemctl enable --now "shelf@$1" >/dev/null 2>&1 || true
  sudo /usr/bin/systemctl restart "shelf@$1"
  i=0
  while [ "$i" -lt 30 ]; do
    if [ "$(curl -fsS --max-time 5 "http://127.0.0.1:$1/healthz" 2>/dev/null || true)" = "ok $2" ]; then return 0; fi
    i=$((i + 1))
    sleep 1
  done
  return 1
}

switch_to "$release"
for p in $ports; do
  if ! restart "$p" "$build"; then
    echo "port $p does not answer with build $build" >&2
    if [ -n "$previous" ] && [ -d "$previous" ]; then
      echo "going back to $previous" >&2
      switch_to "$previous"
      for q in $ports; do sudo /usr/bin/systemctl restart "shelf@$q" || true; done
    fi
    exit 1
  fi
done
# A page through each process, not only the health check.
for p in $ports; do
  curl -fsS --max-time 20 -o /dev/null -H 'X-Forwarded-Proto: https' -H "Host: $(sed -n 's#^SITE_ORIGIN=https://##p' /etc/shelf/env)" "http://127.0.0.1:$p/"
done
# Keep this release and the two before it.
cd /srv/shelf/releases
ls -1t | tail -n +4 | while read -r old; do
  case "$old" in '' | *[!0-9a-f]*) continue ;; esac
  rm -rf -- "/srv/shelf/releases/$old"
done
echo "Serving build $build on ports $ports"
REMOTE
