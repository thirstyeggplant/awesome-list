# Serving the site from one server behind Cloudflare's cache

An alternative to the Worker of [cloudflare.md](cloudflare.md), for when crawlers make the Worker expensive: on
Workers every request is billed, a cached one too (read in Cloudflare's documentation on 2026-12-26). Here
Cloudflare is only a cache in front of a rented server. A page the cache holds costs nothing; only a page it
does not hold reaches the server, whose price is fixed.

**What was run, on 2026-12-27:** `setup.sh` and `deploy.sh` from a Mac against one DigitalOcean server
(Ubuntu 24.04, 2 shared processors, 4 GB), with a build of 671 lists. Both processes answered `/healthz` and
pages on `127.0.0.1`. One process served 225 pages a second of the fastest kind (the home page) and 42 to 49
of the slowest (a filter page, a long list), about a seventh of what a Mac did. **The switch, the same day:** the site was moved to this server behind Cloudflare's cache. About 50 requests
a second reached the server, nearly all filter pages (`/items?…`) with addresses not asked for before, which a
cache cannot answer. With Caddy's health check on, one request in eight failed (502, 503): a busy process
answered the check late and was taken out. With the check removed none failed in two minutes, with the
processors 50 to 90% busy, a median answer of 0.3 s and one in a hundred over 9 s. Two processors are close to
their limit at that traffic. An hour later a burst of about 175 requests a second for filter pages, from over 16,000 addresses, was more
than the two processes could answer, and most of that minute's requests failed (502). Since then a process
that is more than a quarter of a second behind answers a filter page with three filters or more "busy" (503
with `Retry-After`) at once, and Node keeps the web server's connections open for 75 seconds.
On 2026-12-28 at 13:00 UTC a flood of over 400 requests a second for filter pages, from 24,000 addresses,
filled the line of connections waiting for the site's processes; Caddy held the waiting requests, grew to
2.9 GB and was killed by the system. It did not come back by itself and the site answered only from
Cloudflare's cache for nine hours. Since then Caddy restarts by itself and is capped at 1200 MB, waits one
second for a process instead of five, and the processes take a longer line of connections.
**Not run yet:** that answer under real traffic, a rollback, and more than an hour of real traffic.

## The parts

- **The site** is `src/site/server.ts`, the same program as `pnpm serve`: Node, reading `out/site.db` with
  `node:sqlite` and the files of `out/site-assets/`. One process per processor, on ports from 8081, each a
  `systemd` service (`deploy/server/shelf@.service`) that listens on `127.0.0.1` only.
- **Caddy** (`deploy/server/Caddyfile`) takes the requests on 443, compresses, and shares them among the
  processes, passing over one that is restarting.
- **Cloudflare** stands in front as a cache, with no Worker.
- **A release** is a folder `/srv/shelf/releases/<build id>` with the code, the database and the static files;
  `/srv/shelf/current` points at the one being served. `deploy/server/deploy.sh` makes one, switches, restarts
  the processes one at a time and goes back to the release before if one does not answer.

## Setting it up

1. **Rent a server**: Debian 12 or Ubuntu 24.04, 2 to 4 processors, 4 GB of memory, 20 GB of disk.
2. **On the server, as root:** copy `deploy/server/` there and run `sh setup.sh weeklymatcha.com`.
   It also switches on automatic security updates and, when root has a key to log in with, switches
   password logins off.
3. **A certificate for the origin:** in Cloudflare, SSL/TLS → Origin Server → Create Certificate, for the
   site's name and `www`. Save the certificate as `/etc/shelf/origin.pem` and the key as
   `/etc/shelf/origin.key` (owner root, group caddy, mode 640), then `systemctl restart caddy`.
4. **A key for deploying:** `ssh-keygen -t ed25519 -f shelf-deploy -N ''` on your own computer. The public
   half goes into `/srv/shelf/.ssh/authorized_keys` on the server (owner shelf, mode 600). The private half
   goes into the repository's secret `SERVER_SSH_KEY` and nowhere else.
5. **In the repository's settings**, under Secrets and variables → Actions, as variables:
   `SERVER_TARGET` = `shelf@<the server's address>`, and `SERVER_KNOWN_HOSTS` = the output of
   `ssh-keyscan <the server's address>`.
6. **Run the nightly workflow by hand.** It now also deploys to the server. The Worker is still deployed and
   still serves the site: nothing visitors see has changed.
7. **Look at the server before switching:** `curl -H 'Host: weeklymatcha.com' -k https://<address>/healthz`.

## Switching the site over

All in the Cloudflare dashboard, in this order:

1. SSL/TLS → Overview: **Full (strict)**.
2. Caching → Cache Rules: one rule for every request, **Eligible for cache**, edge TTL **use the cache-control
   header**. Without it Cloudflare does not cache pages at all. Where the rule offers to sort the query
   string, switch that on.
3. Caching → Tiered Cache: on.
4. Workers & Pages → shelf → Settings → Domains & Routes: remove both custom domains.
5. DNS: an `A` record for the site's name and one for `www`, to the server's address, both **Proxied**.
6. Check `/healthz` and a few pages. To go back: remove the two records and add the custom domains again.

When the server has served the site for a while, set the variable `DEPLOY_WORKER` to `false`: the nightly
workflow then skips every Cloudflare step and needs none of its secrets. Then delete the Worker and its D1
databases, and cancel Workers Paid.

## What to know

- **A page may be a day old.** The site sends `s-maxage=86400`, and nothing purges the cache after a deploy.
- **The server sees only what the cache does not hold.** With more than a million addresses, the first days
  after the switch are mostly misses.
- **Nobody watches the server.** `systemd` restarts a process that dies and Caddy passes over one that does
  not answer; a server that is down is down until someone looks.
- **The server's address should not be reachable past Cloudflare.** Allow ports 80 and 443 only from
  Cloudflare's published address ranges in the host's firewall. Port 22 stays open, because GitHub's runners
  have no fixed addresses: allow keys only, no passwords.
