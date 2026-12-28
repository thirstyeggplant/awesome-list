#!/bin/sh
# Once, as root, on a fresh Debian 12 or Ubuntu 24.04 server: sh setup.sh weeklymatcha.com
#
# Installs Node and Caddy from their own package sources, makes the user `shelf` and /srv/shelf, and installs
# one service per processor (shelf@8081, shelf@8082, …) behind Caddy. It starts nothing that serves pages:
# there is no release yet. deploy.sh brings the first one. See docs/server.md.
set -eu

host="${1:-}"
if [ -z "$host" ]; then echo "usage: sh setup.sh <host name of the site, without www>" >&2; exit 1; fi
if [ "$(id -u)" != 0 ]; then echo "run this as root" >&2; exit 1; fi
here="$(cd "$(dirname "$0")" && pwd)"

export DEBIAN_FRONTEND=noninteractive
apt-get update
apt-get install -y ca-certificates curl gnupg rsync debian-keyring debian-archive-keyring apt-transport-https

# Node 24, from NodeSource.
if ! command -v node >/dev/null 2>&1; then
  curl -fsSL https://deb.nodesource.com/setup_24.x | bash -
  apt-get install -y nodejs
fi
# Caddy, from its own repository.
if ! command -v caddy >/dev/null 2>&1; then
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' > /etc/apt/sources.list.d/caddy-stable.list
  apt-get update
  apt-get install -y caddy
fi
npm install -g pnpm@10

id shelf >/dev/null 2>&1 || useradd --system --create-home --home-dir /srv/shelf --shell /bin/sh shelf
mkdir -p /srv/shelf/releases /etc/shelf /srv/shelf/.ssh
chown -R shelf:shelf /srv/shelf
chmod 700 /srv/shelf/.ssh

# One process per processor, from port 8081 up.
n="$(nproc)"
ports=''
upstreams=''
i=0
while [ "$i" -lt "$n" ]; do
  p=$((8081 + i))
  ports="$ports $p"
  upstreams="$upstreams 127.0.0.1:$p"
  i=$((i + 1))
done
printf 'SITE_ORIGIN=https://%s\n' "$host" > /etc/shelf/env
printf 'SHELF_HOSTS=%s, www.%s\nSHELF_UPSTREAMS=%s\n' "$host" "$host" "${upstreams# }" > /etc/shelf/caddy.env
printf '%s\n' "${ports# }" > /etc/shelf/ports

install -m 644 "$here/shelf@.service" /etc/systemd/system/shelf@.service
install -m 644 "$here/Caddyfile" /etc/caddy/Caddyfile
mkdir -p /etc/systemd/system/caddy.service.d
# Caddy comes back by itself, and is stopped and started again at 1200 MB instead of taking the whole server's
# memory: on 2026-12-28 a flood made it hold 2.9 GB, the system killed it, and it stayed down for nine hours.
printf '[Service]\nEnvironmentFile=/etc/shelf/caddy.env\nRestart=always\nRestartSec=2\nMemoryMax=1200M\n' > /etc/systemd/system/caddy.service.d/shelf.conf

# deploy.sh restarts the site's processes as the user shelf, and nothing else.
printf 'shelf ALL=(root) NOPASSWD: /usr/bin/systemctl restart shelf@*, /usr/bin/systemctl enable --now shelf@*, /usr/bin/systemctl is-active shelf@*\n' > /etc/sudoers.d/shelf
chmod 440 /etc/sudoers.d/shelf
visudo -cf /etc/sudoers.d/shelf

# Security updates install themselves.
apt-get install -y unattended-upgrades
printf 'APT::Periodic::Update-Package-Lists "1";\nAPT::Periodic::Unattended-Upgrade "1";\n' > /etc/apt/apt.conf.d/20auto-upgrades

# Logging in is by key only, once a key is there to log in with (otherwise this would lock the server).
if [ -s /root/.ssh/authorized_keys ]; then
  printf 'PasswordAuthentication no\nKbdInteractiveAuthentication no\nPermitRootLogin prohibit-password\n' > /etc/ssh/sshd_config.d/00-shelf.conf
  sshd -t
  systemctl reload ssh 2>/dev/null || systemctl reload sshd
else
  echo "No key in /root/.ssh/authorized_keys: password logins are left as they were." >&2
fi

systemctl daemon-reload
echo
echo "Done: $n process(es) on ports${ports}."
echo "Still to do by hand (docs/server.md):"
echo "  1. Put the Cloudflare origin certificate at /etc/shelf/origin.pem and its key at /etc/shelf/origin.key"
echo "     (owner root, group caddy, mode 640), then: systemctl restart caddy"
echo "  2. Put the deploy key's public half in /srv/shelf/.ssh/authorized_keys (owner shelf, mode 600)."
echo "  3. Run deploy.sh from a checkout that has built the site."
