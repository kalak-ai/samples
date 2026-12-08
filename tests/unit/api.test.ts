import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { NextRequest } from 'next/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { addOrder, listOrders, problemWith, resetOrders } from '../../lib/orders';
import { proxy } from '../../proxy';
// @ts-expect-error: a plain JavaScript stand-in
import { stories } from '../../stand-ins/content.mjs';
// @ts-expect-error: a plain JavaScript stand-in
import { stagingOrders } from '../../stand-ins/staging.mjs';

const root = join(import.meta.dirname, '../..');
const read = (path: string) => readFileSync(join(root, path), 'utf8');
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : [join(dir, f)]));
const source = ['app', 'components', 'lib'].flatMap((d) => files(join(root, d))).map((f) => readFileSync(f, 'utf8')).join('\n');

afterEach(resetOrders);

describe('the orders', () => {
  it('come three to a page, with where the next page starts', () => {
    expect(listOrders()).toMatchObject({ next: 3 });
    expect(listOrders().items.map((o) => o.id)).toEqual([1, 2, 3]);
    expect(listOrders(3).items.map((o) => o.id)).toEqual([4, 5, 6]);
    expect(listOrders(3).next).toBeNull();
  });

  it('refuse an order without a name or a total', () => {
    expect(problemWith({ name: '', total: 3 })).toBe('An order needs a name.');
    expect(problemWith({ name: 'Mug', total: 0 })).toBe('An order needs a total above 0.');
    expect(problemWith({ name: 'Mug', total: 3 })).toBeNull();
  });

  it('put a new order first', () => {
    const order = addOrder({ name: ' Mug ', total: 3 });
    expect(order).toEqual({ id: 7, name: 'Mug', email: null, total: 3, status: 'open' });
    expect(listOrders().items[0]).toEqual(order);
  });
});

describe('the API description, openapi.yaml', () => {
  const spec = read('openapi.yaml');
  const described = [...spec.matchAll(/^ {2}(\/api\/[\w/]+):$/gm)].map((m) => m[1]);
  const called = [...new Set([...source.matchAll(/(?:fetch|EventSource)\(\s*[`'](\/api\/[\w/]+)/g)].map((m) => m[1]))];

  it('describes every call the pages make, except the one without a contract', () => {
    expect(called.sort()).toEqual(['/api/me', '/api/orders', '/api/recommendations', '/api/stream']);
    expect(described.sort()).toEqual(['/api/me', '/api/orders', '/api/stream']);
  });

  it('names an operation for the list call and for saving an order', () => {
    for (const id of ['getMe', 'listOrders', 'createOrder', 'streamVisitors']) expect(spec).toContain(`operationId: ${id}`);
  });

  it('leaves GET /api/recommendations to its recorded answers', () => {
    const recorded = JSON.parse(read('recordings/recommendations.json'));
    expect(recorded.calls.length).toBeGreaterThanOrEqual(2);
    for (const call of recorded.calls) expect(call.request).toEqual({ method: 'GET', path: '/api/recommendations' });
  });
});

describe('the server', () => {
  it('writes one log line for each request', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    proxy(new NextRequest('http://localhost:3000/api/orders?cursor=3', { method: 'GET' }));
    expect(log.mock.calls).toEqual([['[server] GET /api/orders?cursor=3']]);
    log.mockRestore();
  });
});

describe('the stand-ins', () => {
  it('the content system has the shortest, the longest, and a story with no summary', () => {
    const titles = stories.map((s: { title: string }) => s.title.length);
    expect(Math.min(...titles)).toBe(titles[0]);
    expect(Math.max(...titles)).toBe(titles[1]);
    expect(stories[2].summary).toBeUndefined();
  });

  it('staging has other orders than the app', () => {
    const live = listOrders(0).items.concat(listOrders(3).items).map((o) => o.name);
    for (const order of stagingOrders) expect(live).not.toContain(order.name);
  });
});
