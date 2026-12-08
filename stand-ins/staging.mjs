// A stand-in for the shop's staging API: the same calls as the app's own API (openapi.yaml), with other orders.
// It does not ask for a sign-in, and answers any site, so a page can be pointed at it.
import { createServer } from 'node:http';

export const stagingOrders = [
  { id: 101, name: 'Staging order: Ceramic Mug', email: 'staging@example.test', total: 18, status: 'open' },
  { id: 102, name: 'Staging order: Copper Kettle', email: null, total: 60, status: 'sent' },
  { id: 103, name: 'Staging order: Linen Apron', email: 'staging@example.test', total: 32, status: 'open' },
  { id: 104, name: 'Staging order: Oak Cutting Board', email: 'staging@example.test', total: 45, status: 'open' },
];

export function startStaging({ port = 3030 } = {}) {
  const orders = stagingOrders.map((o) => ({ ...o }));
  const server = createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const headers = {
      'content-type': 'application/json',
      'access-control-allow-origin': req.headers.origin ?? '*',
      'access-control-allow-credentials': 'true',
      'access-control-allow-headers': 'content-type',
      'access-control-allow-methods': 'GET, POST, OPTIONS',
    };
    const send = (status, body) => {
      res.writeHead(status, headers);
      res.end(body === undefined ? '' : JSON.stringify(body));
    };
    if (req.method === 'OPTIONS') return send(204);
    if (url.pathname === '/api/me') return send(200, { name: 'Staging Tester', email: 'staging@example.test', role: 'member' });
    if (url.pathname !== '/api/orders') return send(404, { error: 'Not found' });
    if (req.method === 'GET') {
      const cursor = Number(url.searchParams.get('cursor') ?? 0) || 0;
      const next = cursor + 3 < orders.length ? cursor + 3 : null;
      return send(200, { items: orders.slice(cursor, cursor + 3), next });
    }
    if (req.method === 'POST') {
      let raw = '';
      req.on('data', (chunk) => (raw += chunk));
      req.on('end', () => {
        let input = {};
        try {
          input = JSON.parse(raw || '{}');
        } catch {
          // an empty order is refused below
        }
        if (typeof input.name !== 'string' || !input.name.trim()) return send(400, { error: 'An order needs a name.' });
        if (typeof input.total !== 'number' || !(input.total > 0)) return send(400, { error: 'An order needs a total above 0.' });
        const order = { id: 100 + orders.length + 1, name: input.name.trim(), email: input.email ?? null, total: input.total, status: 'open' };
        orders.unshift(order);
        send(201, order);
      });
      return undefined;
    }
    return send(405, { error: 'Method not allowed' });
  });
  return new Promise((resolve) => server.listen(port, () => resolve(server)));
}
