import { expect, test } from '@playwright/test';

test('/about shows the three stories from the content system, one with no summary', async ({ page }) => {
  await page.goto('/about');
  const stories = page.getByTestId('story');
  await expect(stories).toHaveCount(3);
  await expect(stories.locator('h3')).toHaveText([
    'Tea',
    'How we fire our stoneware in a wood kiln over three days and nights, and why the ash glaze never comes out the same way twice',
    'Notes from the market',
  ]);
  await expect(stories.nth(2)).toContainText('No summary yet.');
});

test('the page time is written by the server and again by the browser, and differs', async ({ page, request }) => {
  const html = await (await request.get('/about')).text();
  const fromServer = html.match(/data-testid="rendered-at">([\d:.]+)</)[1];
  await page.goto('/about');
  await expect(page.getByTestId('rendered-at')).not.toHaveText(fromServer);
  await expect(page.getByTestId('rendered-at')).toHaveText(/^\d\d:\d\d:\d\d\.\d{3}$/);
});

test('"Log an error" logs a console error from its own file', async ({ page }) => {
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m));
  await page.goto('/');
  await page.getByRole('button', { name: 'Log an error' }).click();
  await expect.poll(() => errors.length).toBe(1);
  expect(errors[0].text()).toBe('Could not load the price list');
  expect(errors[0].location().url).toMatch(/\/_next\/static\/chunks\//);
});

test('the staging stand-in answers the same calls with other orders', async ({ request }) => {
  const body = await (await request.get('http://localhost:3030/api/orders')).json();
  expect(body.items).toHaveLength(3);
  expect(body.items[0].name).toBe('Staging order: Ceramic Mug');
  expect(body.next).toBe(3);
  const saved = await request.post('http://localhost:3030/api/orders', { data: { name: 'From a test', total: 5 } });
  expect(saved.status()).toBe(201);
});

test('the content system lists its content type', async ({ request }) => {
  const body = await (await request.get('http://localhost:3020/content-types')).json();
  expect(body.items.map((t) => t.id)).toEqual(['story']);
});
