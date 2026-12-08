// A stand-in for the shop's content system: three stories (the shortest, the longest, one with no summary)
// and the one content type they belong to.
import { createServer } from 'node:http';

export const contentTypes = [{ id: 'story', name: 'Story', fields: [{ name: 'title', required: true }, { name: 'summary', required: false }] }];

export const stories = [
  { id: 'tea', title: 'Tea', summary: 'A cup, slowly.' },
  {
    id: 'wood-kiln',
    title: 'How we fire our stoneware in a wood kiln over three days and nights, and why the ash glaze never comes out the same way twice',
    summary: 'Three days of feeding the fire by hand, in turns, for the colours no electric kiln can give.',
  },
  { id: 'market', title: 'Notes from the market' },
];

export function startContent({ port = 3020 } = {}) {
  const server = createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const send = (status, body) => {
      res.writeHead(status, { 'content-type': 'application/json', 'access-control-allow-origin': '*' });
      res.end(JSON.stringify(body));
    };
    if (url.pathname === '/content-types') return send(200, { items: contentTypes });
    if (url.pathname === '/entries') {
      const type = url.searchParams.get('type');
      if (type && type !== 'story') return send(200, { items: [] });
      return send(200, { items: stories });
    }
    const one = url.pathname.match(/^\/entries\/([\w-]+)$/);
    if (one) {
      const story = stories.find((s) => s.id === one[1]);
      return story ? send(200, story) : send(404, { error: 'No such entry' });
    }
    send(404, { error: 'Not found' });
  });
  return new Promise((resolve) => server.listen(port, () => resolve(server)));
}
