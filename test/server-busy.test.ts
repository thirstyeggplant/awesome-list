import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { describe, expect, it } from 'vitest';
import { BEHIND_MS, behindClock, bridge, isDeepFilter } from '../src/site/server.js';

const page = (): Promise<Response> => Promise.resolve(new Response('a page'));

async function answers(behind: number, path: string): Promise<{ status: number; retry: string | null; text: string }> {
  const server = createServer(bridge(page, false, () => behind));
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => { resolve(); }));
  try {
    const { port } = server.address() as AddressInfo;
    const r = await fetch(`http://127.0.0.1:${port}${path}`);
    return { status: r.status, retry: r.headers.get('retry-after'), text: await r.text() };
  } finally {
    server.close();
  }
}

describe('a process that has fallen behind', () => {
  it('knows a filter page with many filters', () => {
    expect(isDeepFilter('/items?lang=go&license=mit&stars=100')).toBe(true);
    expect(isDeepFilter('/de/items?in=2&license=mit&list=a%2Fb&topic=x')).toBe(true);
    expect(isDeepFilter('/items?lang=go&license=mit')).toBe(false);
    expect(isDeepFilter('/items')).toBe(false);
    expect(isDeepFilter('/lists/a/b?x=1&y=2&z=3')).toBe(false);
    expect(isDeepFilter('/search?q=a&b=1&c=2')).toBe(false);
  });

  it('answers busy for a deep filter page, and only for that', async () => {
    const deep = '/items?lang=go&license=mit&stars=100';
    expect(await answers(BEHIND_MS + 1, deep)).toMatchObject({ status: 503, retry: '120' });
    expect(await answers(BEHIND_MS + 1, '/items?lang=go')).toMatchObject({ status: 200, text: 'a page' });
    expect(await answers(BEHIND_MS + 1, '/')).toMatchObject({ status: 200 });
    expect(await answers(0, deep)).toMatchObject({ status: 200, text: 'a page' });
  });

  it('measures how late its timer is', () => {
    let t = 0;
    const clock = behindClock(() => t);
    expect(clock.behind()).toBe(0);
    t = 1050;
    expect(clock.behind()).toBe(1000);
    clock.stop();
  });
});
