// Serves the pages exactly as they are written: there is no build step. It only adds the one header the
// checks need, `Content-Security-Policy: script-src 'self'` (build/test-environment.md, RR-F6), so the inline
// script in index.html is refused by the browser. Node's own modules only.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const port = Number(process.env.PORT || 4176);

// What may be served. Everything else in the folder (tests, node_modules, this file) is not part of the site.
const servedFolders = ['about', 'animations', 'products', 'css', 'js', 'images', 'media'];
const servedFiles = ['index.html'];
// The element from an installed package: the browser loads the package's own file, untouched.
const vendor = { '/vendor/cally.js': 'node_modules/cally/dist/cally.js' };

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webm': 'video/webm',
};

const headers = (type) => ({
  'Content-Type': type,
  'Content-Security-Policy': "script-src 'self'",
  'Cache-Control': 'no-cache',
});

function fileFor(pathname) {
  if (vendor[pathname]) return join(root, vendor[pathname]);
  const parts = normalize(decodeURIComponent(pathname)).split(/[\\/]+/).filter(Boolean);
  if (parts.includes('..')) return null;
  if (parts.length === 0) return join(root, 'index.html');
  if (parts.length === 1 && servedFiles.includes(parts[0])) return join(root, parts[0]);
  if (!servedFolders.includes(parts[0])) return null;
  const path = join(root, ...parts);
  if (!path.startsWith(root) || !existsSync(path)) return null;
  // Clean addresses: /about is about/index.html.
  if (statSync(path).isDirectory()) return existsSync(join(path, 'index.html')) ? join(path, 'index.html') : null;
  return path;
}

const server = createServer((request, response) => {
  const { pathname } = new URL(request.url, 'http://localhost');
  const file = fileFor(pathname);
  if (!file || !existsSync(file) || statSync(file).isDirectory()) {
    response.writeHead(404, headers(types['.html']));
    createReadStream(join(root, '404.html')).pipe(response);
    return;
  }
  response.writeHead(200, headers(types[extname(file)] || 'application/octet-stream'));
  if (request.method === 'HEAD') {
    response.end();
    return;
  }
  createReadStream(file).pipe(response);
});

server.listen(port, () => {
  console.log(`Sample Shop (plain HTML and CSS) on http://localhost:${port}`);
});
