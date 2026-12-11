// The sample app's own check (build/worker.md): run after `npm run build`, it starts the built server and
// reads what each page and stylesheet holds. It uses only Node's own test runner, so the app keeps no test
// framework of its own (build/test-environment.md: `sveltekit-scss` has no tests).
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { after, before, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const port = 4190 + Math.floor(Math.random() * 100);
const base = `http://localhost:${port}`;
let server;

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const page = async (path) => {
  const response = await fetch(base + path);
  return { status: response.status, html: await response.text() };
};
const builtCss = () => {
  const dir = `${root}build/client/_app/immutable/assets/`;
  return readdirSync(dir)
    .filter((f) => f.endsWith('.css'))
    .map((f) => readFileSync(dir + f, 'utf8'))
    .join('\n');
};

before(async () => {
  assert.ok(existsSync(`${root}build/index.js`), 'run `npm run build` first');
  server = spawn(process.execPath, ['build'], { cwd: root, env: { ...process.env, PORT: String(port) } });
  for (let i = 0; i < 50; i += 1) {
    try {
      await fetch(base);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 100));
    }
  }
  throw new Error('the built server did not start');
});

after(() => server?.kill());

describe('home page', () => {
  test('has the heading, the total and four cards in order', async () => {
    const { status, html } = await page('/');
    assert.equal(status, 200);
    assert.match(html, /<h1[^>]*>Welcome back<\/h1>/);
    assert.match(html, /Total: <strong>12<\/strong> items/);
    const titles = [...html.matchAll(/class="card__title[^"]*">([^<]+)</g)].map((m) => m[1]);
    assert.deepEqual(titles, ['Ceramic Mug', 'Linen Apron', 'Oak Cutting Board', 'Copper Kettle']);
    for (const slug of ['ceramic-mug', 'linen-apron', 'oak-cutting-board', 'copper-kettle']) {
      assert.match(html, new RegExp(`href="/products/${slug}"[^>]*>View details`));
    }
    assert.equal(html.match(/>More<\/button>/g)?.length, 4);
  });

  test('has the form, the search field, the dialog trigger, a canvas, a video and the error buttons', async () => {
    const { html } = await page('/');
    assert.match(html, /Create an account/);
    assert.match(html, /name="name"/);
    assert.match(html, /type="email"[^>]*required/);
    assert.match(html, /type="password"/);
    assert.match(html, />Create account<\/button>/);
    assert.match(html, /Search\s*<input[^>]*placeholder="Search products"/);
    assert.match(html, />Size guide</);
    assert.match(html, /<canvas/);
    assert.match(html, /<video/);
    assert.match(html, />Throw an error<\/button>/);
    assert.match(html, />Reject a promise<\/button>/);
    assert.match(html, /role="status"[^>]*>Saved</);
  });

  test('has the shared layout: navigation, menu, status, contact and the footer', async () => {
    const { html } = await page('/');
    for (const [href, label] of [['/', 'Home'], ['/about', 'About'], ['/animations', 'Animations'], ['/about#careers', 'Careers']]) {
      assert.match(html, new RegExp(`href="${href}"[^>]*>${label}</a>`));
    }
    assert.match(html, />\s*Menu\s*<\/button>/);
    assert.match(html, /Store open/);
    assert.match(html, />Contact sales</);
    assert.match(html, /<footer[^>]*>[\s\S]*© Sample Shop/);
  });

  test('has a button that only wide sizes show (RD-01.05)', async () => {
    const { html } = await page('/');
    assert.match(html, /<button[^>]*header__demo[^>]*>\s*Request a demo\s*<\/button>/);
    assert.match(read('src/lib/Header.svelte'), /@include from\(md\) \{[\s\S]*\.header__demo \{\s*display: inline-block;\s*position: absolute;/);
  });
});

describe('other routes', () => {
  test('about, pricing, animations and each product render', async () => {
    assert.match((await page('/about')).html, /About Sample Shop[\s\S]*id="careers"/);
    assert.match((await page('/pricing')).html, /<h1[^>]*>Pricing<\/h1>/);
    const animations = (await page('/animations')).html;
    for (const text of ['Move the box', 'This message hides after 3 seconds', 'Worker ticks:', 'class="frames', '<video']) {
      assert.ok(animations.includes(text), text);
    }
    const product = await page('/products/copper-kettle');
    assert.match(product.html, /<h1[^>]*>Copper Kettle<\/h1>[\s\S]*\$60[\s\S]*Handmade in small batches\./);
    assert.match(product.html, /<header[\s\S]*<footer/);
    assert.equal((await page('/products/no-such-thing')).status, 404);
  });
});

describe('styles', () => {
  test('the theme is an SCSS variables partial with a spacing scale', () => {
    const partial = read('src/lib/styles/_variables.scss');
    assert.match(partial, /^\$color-primary: #2563eb;/m);
    for (let i = 1; i <= 8; i += 1) assert.match(partial, new RegExp(`^\\$space-${i}: `, 'm'));
    assert.match(read('src/lib/Card.svelte'), /padding: \$space-4;/);
    assert.match(read('src/lib/Card.svelte'), /color: #b45309;/, 'one fixed colour outside the theme');
  });

  test('the breakpoints are an SCSS mixin at 768px and 1024px', () => {
    assert.match(read('src/lib/styles/_mixins.scss'), /@mixin from\(\$name\)/);
    assert.match(read('src/lib/Header.svelte'), /@include from\(md\)[\s\S]*@include from\(lg\)/);
  });

  test('the built CSS holds every rule the checks name', () => {
    const css = builtCss();
    assert.match(css, /@media \(prefers-color-scheme:\s*dark\)/);
    assert.match(css, /@media \((min-width:\s*768px|width\s*>=\s*768px)\)/);
    assert.match(css, /@media \((min-width:\s*1024px|width\s*>=\s*1024px)\)/);
    assert.match(css, /@container card \((max-width:\s*399px|width\s*<=\s*399px)\)/);
    assert.match(css, /font-size:\s*clamp\(/);
    assert.match(css, /@keyframes fade-up\s*\{\s*(from|0%)\s*\{[^}]*translateY\(20px\)/);
    assert.match(css, /animation:\s*(fade-up \.6s|\.6s[^;]*fade-up)/);
    assert.match(css, /@keyframes pulse-dot/);
    assert.match(css, /animation-timeline:\s*view\(\)/);
    assert.match(css, /transition:\s*opacity \.2s/);
    assert.match(css, /background:\s*#2563eb/);
  });
});

describe('files kept beside the app', () => {
  test('the footer is locked through CODEOWNERS', () => {
    assert.match(read('CODEOWNERS'), /^\/src\/lib\/Footer\.svelte /m);
  });

  test('the performance budget names a Largest Contentful Paint budget', () => {
    const budget = JSON.parse(read('budget.json'));
    assert.ok(budget[0].timings.some((t) => t.metric === 'largest-contentful-paint' && t.budget === 2500));
  });

  test('the element added after load is in the client script', () => {
    assert.match(read('src/hooks.client.js'), /Added by script after load/);
  });

  test('the heavy image for the performance flags exists, is over the image budget, and no page uses it', () => {
    const image = 'static/images/workshop-heavy.jpg';
    const bytes = statSync(root + image).size;
    const budget = JSON.parse(read('budget.json'))[0].resourceSizes.find((r) => r.resourceType === 'image').budget;
    assert.ok(bytes > budget * 1024, `${bytes} bytes is not over the ${budget} KB image budget`);
    assert.ok(bytes > 2 * 1024 * 1024);
    for (const file of ['src/lib/data/products.js', 'src/routes/+page.svelte', 'src/routes/about/+page.svelte', 'src/routes/pricing/+page.svelte', 'src/routes/products/[slug]/+page.svelte']) {
      assert.ok(!read(file).includes('workshop-heavy'), `${file} uses the heavy image`);
    }
  });
});
