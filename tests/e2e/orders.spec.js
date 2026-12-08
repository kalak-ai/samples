import { expect, test } from '@playwright/test';
import { signIn } from './helpers.js';

const orders = (page) => page.getByTestId('order-card');

test('the order list loads three orders from GET /api/orders when the page opens', async ({ page }) => {
  const list = page.waitForResponse((r) => r.url().endsWith('/api/orders') && r.request().method() === 'GET');
  await signIn(page);
  const answer = await list;
  expect(answer.status()).toBe(200);
  const body = await answer.json();
  expect(body.items).toHaveLength(3);
  expect(body.next).toBe(3);
  await expect(orders(page)).toHaveCount(3);
  await expect(orders(page).first()).toContainText(body.items[0].name);
});

test('"Load more" adds the next orders to the list', async ({ page }) => {
  await signIn(page);
  await expect(orders(page)).toHaveCount(3);
  const more = page.waitForResponse((r) => r.url().endsWith('/api/orders?cursor=3'));
  await page.getByRole('button', { name: 'Load more' }).click();
  expect((await more).status()).toBe(200);
  await expect(orders(page)).toHaveCount(6);
  await expect(page.getByRole('button', { name: 'Load more' })).toHaveCount(0);
});

test('the list has its own empty state', async ({ page }) => {
  await signIn(page);
  await page.route('**/api/orders', (route) => route.fulfill({ json: { items: [], next: null } }));
  await page.reload();
  await expect(page.getByText('No orders yet.')).toBeVisible();
  await expect(orders(page)).toHaveCount(0);
});

test('the list has its own error state, and "Try again" loads it again', async ({ page }) => {
  await signIn(page);
  await page.route('**/api/orders', (route) => route.fulfill({ status: 500, json: { error: 'Down' } }));
  await page.reload();
  await expect(page.getByRole('alert').filter({ hasText: 'Could not load your orders.' })).toBeVisible();
  await page.unroute('**/api/orders');
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(orders(page)).toHaveCount(3);
});

test('the save button sends one POST /api/orders, is disabled while saving, and the order joins the list', async ({ page }) => {
  await signIn(page);
  await expect(orders(page)).toHaveCount(3);
  const form = page.getByRole('form', { name: 'New order' });
  await form.getByLabel('Order name').fill('Copper Kettle, gift wrapped');
  await form.getByLabel('Total').fill('64');
  let release;
  const held = new Promise((resolve) => (release = resolve));
  const posts = [];
  await page.route('**/api/orders', async (route) => {
    if (route.request().method() !== 'POST') return route.fallback();
    posts.push(route.request().postDataJSON());
    await held;
    return route.fallback();
  });
  await form.getByRole('button', { name: 'Save order' }).click();
  const saving = form.getByRole('button', { name: 'Saving…' });
  await expect(saving).toBeDisabled();
  release();
  await expect(form.getByRole('button', { name: 'Save order' })).toBeEnabled();
  expect(posts).toEqual([{ name: 'Copper Kettle, gift wrapped', total: 64 }]);
  await expect(orders(page).first()).toContainText('Copper Kettle, gift wrapped');
});

test('the API refuses calls without a sign-in, and an order without a name', async ({ page, request }) => {
  expect((await request.get('/api/orders')).status()).toBe(401);
  expect((await request.get('/api/me')).status()).toBe(401);
  await signIn(page);
  const refused = await page.request.post('/api/orders', { data: { name: ' ', total: 5 } });
  expect(refused.status()).toBe(400);
  expect(await refused.json()).toEqual({ error: 'An order needs a name.' });
});

test('a long order name runs out of its card', async ({ page }) => {
  await signIn(page);
  await page.route('**/api/orders', (route) =>
    route.fulfill({ json: { items: [{ id: 9, name: 'A very long order name '.repeat(9), email: null, total: 9, status: 'open' }], next: null } }),
  );
  await page.reload();
  const name = orders(page).first().locator('p').first();
  expect(await name.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
});

test('the recommendations come from GET /api/recommendations, a call with no contract', async ({ page }) => {
  await signIn(page);
  const picks = page.getByRole('region', { name: 'Recommended for you' });
  await expect(picks.getByRole('link')).toHaveText(['Copper Kettle', 'Linen Apron']);
});

test('the live stream changes the value every second, and shows the app\'s own reconnect state when cut', async ({ page }) => {
  await signIn(page);
  const live = page.getByTestId('live-visitors');
  await expect(live).toHaveAttribute('data-state', 'live');
  const seen = new Set();
  await expect
    .poll(async () => {
      seen.add(await live.textContent());
      return seen.size;
    }, { timeout: 6000, intervals: [400] })
    .toBeGreaterThanOrEqual(3);
  await page.route('**/api/stream', (route) => route.abort());
  await page.evaluate(() => window.stop());
  await expect(live).toHaveText('Reconnecting…', { timeout: 10_000 });
});
