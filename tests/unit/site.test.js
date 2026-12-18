// What the pages, the stylesheets and the server hold, read without a browser (Node's own test runner).
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { after, before, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../..', import.meta.url));
const port = 4290 + Math.floor(Math.random() * 100);
const base = `http://localhost:${port}`;
let server;

const read = (path) => readFileSync(`${root}${path}`, 'utf8');
const get = async (path) => {
  const response = await fetch(base + path);
  return { status: response.status, headers: response.headers, body: await response.text() };
};
const products = [
  ['Ceramic Mug', 'ceramic-mug', 18],
  ['Linen Apron', 'linen-apron', 32],
  ['Oak Cutting Board', 'oak-cutting-board', 45],
  ['Copper Kettle', 'copper-kettle', 60],
];
const pages = ['/', '/about', '/animations', ...products.map(([, slug]) => `/products/${slug}`)];

before(async () => {
  server = spawn(process.execPath, ['server.mjs'], { cwd: root, env: { ...process.env, PORT: String(port) } });
  for (let i = 0; i < 50; i += 1) {
    try {
      await fetch(base);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 100));
    }
  }
  throw new Error('the server did not start');
});

after(() => server?.kill());

describe('the server', () => {
  test("serves every page with \"Content-Security-Policy: script-src 'self'\"", async () => {
    for (const path of [...pages, '/css/styles.css', '/js/home.js', '/vendor/cally.js']) {
      const { status, headers } = await get(path);
      assert.equal(status, 200, path);
      assert.equal(headers.get('content-security-policy'), "script-src 'self'", path);
    }
  });

  test("serves the package's own file, and nothing outside the site", async () => {
    assert.match((await get('/vendor/cally.js')).headers.get('content-type'), /javascript/);
    const outside = [
      '/package.json',
      '/server.mjs',
      '/node_modules/cally/package.json',
      '/tests/unit/site.test.js',
      '/css/%2e%2e/package.json',
      '/products/no-such-thing',
    ];
    for (const path of outside) {
      assert.equal((await get(path)).status, 404, path);
    }
  });
});

describe('the home page', () => {
  test('has the heading, the total and four cards written out by hand, in order', async () => {
    const html = (await get('/')).body;
    assert.match(html, /<h1>Welcome back<\/h1>/);
    assert.match(html, /Total: <strong>12<\/strong> items/);
    const titles = [...html.matchAll(/class="card__title">([^<]+)</g)].map((m) => m[1]);
    assert.deepEqual(titles, products.map(([title]) => title));
    for (const [, slug, price] of products) {
      assert.match(html, new RegExp(`src="/images/${slug}.svg"`));
      assert.match(html, new RegExp(`\\$${price}<`));
      assert.match(html, new RegExp(`href="/products/${slug}">View details</a>`));
    }
    assert.equal(html.match(/>More<\/button>/g)?.length, 4);
    assert.equal(html.match(/Handmade in small batches\./g)?.length, 4);
  });

  test('has the form, the search field, the date picker from a package, a canvas, a video and the error buttons', async () => {
    const html = (await get('/')).body;
    assert.match(html, /<form class="signup">\s*<h2>Create an account<\/h2>/);
    assert.match(html, /Name <input[^>]*name="name"/);
    assert.match(html, /Email <input[^>]*type="email"[^>]*required/);
    assert.match(html, /Password <input[^>]*type="password"/);
    assert.match(html, />Create account<\/button>/);
    assert.match(html, /Search\s*<input[^>]*placeholder="Search products"/);
    assert.match(html, /<calendar-date[\s\S]*<\/calendar-date>/);
    assert.match(html, /<script type="module" src="\/vendor\/cally.js">/);
    assert.match(html, /<canvas/);
    assert.match(html, /<video/);
    assert.match(html, />Throw an error<\/button>/);
    assert.match(html, />Reject a promise<\/button>/);
    assert.match(html, /role="status">Saved</);
    assert.match(html, /href="https:\/\/example.com"/);
  });

  test('has exactly one inline script', async () => {
    const html = (await get('/')).body;
    const scripts = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)];
    const inline = scripts.filter(([, attributes]) => !/\ssrc=/.test(attributes));
    assert.equal(inline.length, 1);
    assert.ok(inline[0][2].trim().length > 0);
  });
});

describe('every page', () => {
  test('has the navigation, the status, "Contact sales" and the footer', async () => {
    const links = [
      ['/', 'Home'],
      ['/about', 'About'],
      ['/animations', 'Animations'],
      ['/about#careers', 'Careers'],
    ];
    for (const path of pages) {
      const html = (await get(path)).body;
      for (const [href, label] of links) {
        assert.match(html, new RegExp(`href="${href}"[^>]*>${label}</a>`), `${path}: ${label}`);
      }
      assert.match(html, /Store open/, path);
      assert.match(html, />Contact sales</, path);
      assert.match(html, /<footer class="footer">[\s\S]*© Sample Shop/, path);
    }
  });

  test('about, animations and each product say what they should', async () => {
    assert.match((await get('/about')).body, /About Sample Shop[\s\S]*id="careers"/);
    const animations = (await get('/animations')).body;
    const expected = [
      'Move the box',
      'This message hides after 3 seconds',
      'minutes ago',
      'Worker ticks:',
      'class="frames"',
      '<video',
      'class="spinner"',
    ];
    for (const text of expected) assert.ok(animations.includes(text), text);
    for (const [title, slug, price] of products) {
      const html = (await get(`/products/${slug}`)).body;
      assert.match(html, new RegExp(`<h1>${title}</h1>[\\s\\S]*\\$${price}[\\s\\S]*Handmade in small batches\\.`));
    }
  });
});

describe('the styles', () => {
  test('there is no theme: no CSS variables, no theme file, no tokens file, no dark values', () => {
    const files = readdirSync(root, { recursive: true }).filter((f) => !f.startsWith('node_modules') && !f.startsWith('tests') && !f.startsWith('.git'));
    assert.ok(!files.some((f) => /theme|tokens?\.(json|css|js)$/i.test(f)), 'no theme or tokens file');
    const code = files.filter((f) => /\.(css|html|js|mjs)$/.test(f));
    assert.ok(code.some((f) => f.endsWith('.css')));
    for (const file of code) {
      const text = read(file);
      assert.doesNotMatch(text, /var\(--/, `${file} uses no CSS variable`);
      assert.doesNotMatch(text, /(^|[\s;{])--[\w-]+\s*:/m, `${file} defines no CSS variable`);
      assert.doesNotMatch(text, /:root\b/, `${file} has no :root block`);
      assert.doesNotMatch(text, /prefers-color-scheme/, `${file} has no dark values`);
      assert.doesNotMatch(text, /theme-color/, `${file} has no theme colour`);
    }
  });

  test('every value is written where it is used: the buttons\' background, the card padding, the price', () => {
    const css = read('css/styles.css');
    assert.match(css, /\.button \{[^}]*background: #2563eb;/);
    assert.match(css, /\.card__price \{[^}]*color: #b45309;/);
    assert.match(css, /\.card \{[^}]*padding: 16px;/);
  });

  test('two breakpoints as plain media queries, one container query, one clamp() font size', () => {
    const css = read('css/styles.css');
    assert.match(css, /@media \(min-width: 768px\)/);
    assert.match(css, /@media \(min-width: 1024px\)/);
    assert.equal(css.match(/@container /g)?.length, 1);
    assert.match(css, /@container card \(max-width: 399px\)/);
    assert.equal(css.match(/clamp\(/g)?.length, 1);
    assert.match(css, /font-size: clamp\(1\.75rem, 1rem \+ 3vw, 3rem\);/);
  });

  test("the animations: pulse-dot, a 1-second keyframe animation, the toast's transition", () => {
    const css = read('css/styles.css');
    assert.match(css, /@keyframes pulse-dot/);
    assert.match(css, /\.status-dot \{[^}]*animation: pulse-dot/);
    assert.match(css, /\.toast \{[^}]*transition: opacity 0\.2s/);
    assert.match(read('css/animations.css'), /animation: spin 1s linear infinite;/);
  });
});

describe('files beside the pages', () => {
  test('the footer is locked through CODEOWNERS', () => {
    assert.match(read('CODEOWNERS'), /^\/css\/footer\.css @/m);
  });

  test('the date picker comes from the installed package cally', () => {
    const manifest = JSON.parse(read('package.json'));
    assert.ok(manifest.dependencies.cally);
    assert.ok(read('server.mjs').includes("'node_modules/cally/dist/cally.js'"));
  });
});
