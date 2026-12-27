import type { AddressInfo } from 'node:net';
import { describe, expect, it } from 'vitest';
import { serve } from '../src/site/server.js';

/** A handler that answers with the address it was asked for. */
const echo = (req: Request): Promise<Response> => Promise.resolve(new Response(req.url));

async function asked(options: { trustProxy?: boolean }, headers: Record<string, string>): Promise<string> {
  const server = await serve(echo, 0, { host: '127.0.0.1', ...options });
  try {
    const { port } = server.address() as AddressInfo;
    return await (await fetch(`http://127.0.0.1:${port}/lists?x=1`, { headers })).text();
  } finally {
    server.close();
  }
}

describe('the Node server behind a web server', () => {
  it('believes X-Forwarded-Proto only when told to trust the proxy', async () => {
    const https = { 'X-Forwarded-Proto': 'https' };
    expect(await asked({ trustProxy: true }, https)).toMatch(/^https:\/\/127\.0\.0\.1:\d+\/lists\?x=1$/);
    expect(await asked({ trustProxy: false }, https)).toMatch(/^http:\/\//);
    expect(await asked({}, https)).toMatch(/^http:\/\//);
    expect(await asked({ trustProxy: true }, {})).toMatch(/^http:\/\//);
    expect(await asked({ trustProxy: true }, { 'X-Forwarded-Proto': 'ftp' })).toMatch(/^http:\/\//);
  });
});
