// pnpm serve: the site on this computer, as the Worker serves it. A node:http bridge to the same handler,
// with the static files of out/site-assets/ served first (and their _headers), as Cloudflare does.
// Environment: PORT (8080), SITE_DB (out/site.db), SITE_ASSETS (out/site-assets), SITE_ORIGIN; and for a server
// behind a web server of its own (docs/server.md): HOST (the address to listen on; every address when not set) and
// TRUST_PROXY=1 (the request came over https when X-Forwarded-Proto says so).
import { readFile, stat } from 'node:fs/promises';
import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http';
import { extname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { fileAssets, fileOf, nodeSql } from './adapters/node.js';
import { createApp, type Handler } from './app.js';
import { LOCAL_ORIGIN } from './config.js';

const STATIC_TYPES: Record<string, string> = {
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.bin': 'application/octet-stream',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
  '.webmanifest': 'application/manifest+json',
};

interface HeaderRule { pattern: RegExp; headers: [string, string][] }

/** Cloudflare's _headers file: a path (with * as a wildcard), then indented `Name: value` lines. */
export function parseHeaders(text: string): HeaderRule[] {
  const rules: HeaderRule[] = [];
  for (const line of text.split('\n')) {
    if (line.trim() === '' || line.trim().startsWith('#')) continue;
    if (!/^\s/.test(line)) {
      const re = line.trim().replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
      rules.push({ pattern: new RegExp(`^${re}$`), headers: [] });
      continue;
    }
    const m = /^\s+([^:]+):\s*(.*)$/.exec(line);
    const rule = rules[rules.length - 1];
    if (m && rule) rule.headers.push([m[1] ?? '', m[2] ?? '']);
  }
  return rules;
}

/** Static files first, then the site. */
export async function nodeHandler(assetsDir: string, app: Handler): Promise<Handler> {
  let rules: HeaderRule[];
  try {
    rules = parseHeaders(await readFile(join(assetsDir, '_headers'), 'utf8'));
  } catch {
    rules = [];
  }
  return async (req) => {
    const path = new URL(req.url).pathname;
    const file = path === '/_headers' || path.endsWith('/') ? null : fileOf(assetsDir, path);
    if (file !== null && (req.method === 'GET' || req.method === 'HEAD')) {
      const info = await stat(file).catch(() => null);
      if (info?.isFile()) {
        const headers = new Headers({ 'Content-Type': STATIC_TYPES[extname(file)] ?? 'application/octet-stream' });
        for (const rule of rules) if (rule.pattern.test(path)) for (const [k, v] of rule.headers) headers.set(k, v);
        return new Response(req.method === 'HEAD' ? null : await readFile(file), { headers });
      }
    }
    return app(req);
  };
}

/** A filter page with this many filters or more is the first thing given up when the process falls behind. */
export const DEEP_FILTERS = 3;
/** How far behind (ms) the process may be before deep filter pages are answered "busy". */
export const BEHIND_MS = 250;
/** How many pages one process may be making at once before deep filter pages are answered "busy". */
export const AT_ONCE = 6;

/** Is this a filter page with many filters: one of millions of addresses, which no cache has seen before? */
export function isDeepFilter(url: string): boolean {
  const q = url.indexOf('?');
  if (q < 0) return false;
  const path = url.slice(0, q);
  if (!path.endsWith('/items')) return false;
  return url.slice(q + 1).split('&').filter((part) => part.includes('=')).length >= DEEP_FILTERS;
}

/**
 * How far behind the process is: a timer that should fire every 50 ms says how late it was. The database is read
 * in the same thread, so requests wait in a line; when the line is long the timer is late by as much.
 */
export function behindClock(now: () => number = () => performance.now()): { behind: () => number; stop: () => void } {
  const every = 50;
  let last = now();
  const timer = setInterval(() => { last = now(); }, every);
  timer.unref();
  return { behind: () => Math.max(0, now() - last - every), stop: () => { clearInterval(timer); } };
}

/** node:http to a Request, and the Response back. `behind` says how late the process is (ms); none means never. */
export function bridge(handler: Handler, trustProxy = false, behind: () => number = () => 0): (req: IncomingMessage, res: ServerResponse) => void {
  let inProgress = 0;
  return (req, res) => {
    // Too far behind: a deep filter page is answered at once, without the database, so that the line gets
    // shorter and every other page stays quick. 503 with Retry-After is what a crawler is asked to respect.
    // The count matters more than the clock: requests that arrive together are all taken in before the first
    // one reads the database, so the clock is not late yet when the line is already long (2026-12-28).
    if ((inProgress >= AT_ONCE || behind() > BEHIND_MS) && isDeepFilter(req.url ?? '/')) {
      res.writeHead(503, { 'Content-Type': 'text/plain; charset=utf-8', 'Retry-After': '120', 'Cache-Control': 'no-store' });
      res.end('Busy: please try again in a few minutes\n');
      return;
    }
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) {
      if (v !== undefined) headers.set(k, Array.isArray(v) ? v.join(', ') : v);
    }
    // Behind a web server on the same machine the request reaches this one over plain http whatever the visitor
    // used; only then is the header believed.
    const scheme = trustProxy && req.headers['x-forwarded-proto'] === 'https' ? 'https' : 'http';
    const url = `${scheme}://${req.headers.host ?? 'localhost'}${req.url ?? '/'}`;
    inProgress += 1;
    let counted = true;
    const done = (): void => { if (counted) { counted = false; inProgress -= 1; } };
    res.on('close', done);
    handler(new Request(url, { method: req.method ?? 'GET', headers }))
      .then(async (r) => {
        const body = r.body === null ? null : Buffer.from(await r.arrayBuffer());
        res.writeHead(r.status, Object.fromEntries(r.headers));
        res.end(body);
      })
      .catch((e: unknown) => {
        console.error(e);
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Something went wrong\n');
      });
  };
}

export function serve(handler: Handler, port: number, options: { host?: string; trustProxy?: boolean } = {}): Promise<Server> {
  const clock = behindClock();
  const server = createServer(bridge(handler, options.trustProxy ?? false, clock.behind));
  // The web server in front keeps connections open and uses them again; closing one after Node's usual five
  // seconds cut off requests that had just been sent on it.
  server.keepAliveTimeout = 75_000;
  server.headersTimeout = 80_000;
  server.on('close', clock.stop);
  // A long line of connections waiting to be taken in: in a flood the usual 511 filled and the rest timed out.
  return new Promise((resolve) => server.listen({ port, ...(options.host === undefined ? {} : { host: options.host }), backlog: 4096 }, () => { resolve(server); }));
}

async function main(): Promise<void> {
  const started = performance.now();
  const port = Number(process.env.PORT ?? 8080);
  const dbPath = process.env.SITE_DB ?? 'out/site.db';
  const assetsDir = process.env.SITE_ASSETS ?? 'out/site-assets';
  const origin = (process.env.SITE_ORIGIN ?? LOCAL_ORIGIN).replace(/\/+$/, '');
  const sql = nodeSql(dbPath);
  const app = createApp({ sql: () => sql, loadAsset: fileAssets(assetsDir), origin });
  const host = process.env.HOST === undefined || process.env.HOST === '' ? undefined : process.env.HOST;
  const server = await serve(await nodeHandler(assetsDir, app), port, { ...(host === undefined ? {} : { host }), trustProxy: process.env.TRUST_PROXY === '1' });
  const address = server.address();
  const shown = typeof address === 'object' && address !== null ? address.port : port;
  console.log(`serving ${dbPath} and ${assetsDir} on http://localhost:${shown} (ready in ${Math.round(performance.now() - started)} ms)`);
  const stop = (): void => {
    server.close(() => {
      sql.close();
      process.exit(0);
    });
  };
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
}

if (process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((e: unknown) => {
    console.error(e);
    process.exit(1);
  });
}
