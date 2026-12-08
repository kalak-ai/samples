import { expect, test } from '@playwright/test';

const mainNav = (page) => page.getByRole('navigation', { name: 'Main' });

test('the main navigation links to /about and /animations', async ({ page }) => {
  await page.goto('/');
  await mainNav(page).getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveURL('/about');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('About Sample Shop');
  await mainNav(page).getByRole('link', { name: 'Animations' }).click();
  await expect(page).toHaveURL('/animations');
  await mainNav(page).getByRole('link', { name: 'Home' }).click();
  await expect(page).toHaveURL('/');
});

test('/about opens directly, rendered on the server', async ({ request }) => {
  const html = await (await request.get('/about')).text();
  expect(html).toContain('About Sample Shop');
});

test('each product has its own page', async ({ page }) => {
  await page.goto('/products/copper-kettle');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Copper Kettle');
  await expect(page.getByText('$60')).toBeVisible();
  await expect(page.getByText('Handmade in small batches.')).toBeVisible();
});

test('"Throw an error" throws "Boom" and "Reject a promise" leaves a rejection nobody handles', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await page.getByRole('button', { name: 'Throw an error' }).click();
  await page.getByRole('button', { name: 'Reject a promise' }).click();
  await expect.poll(() => errors.length).toBe(2);
  expect(errors[0]).toBe('Boom');
  expect(errors[1]).toBe('Nobody handles this');
});

test.describe('the animations page', () => {
  test('has each kind of moving thing', async ({ page }) => {
    await page.goto('/animations');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Animations');
    const spinner = page.getByTestId('spinner');
    expect(await spinner.evaluate((el) => getComputedStyle(el).animationName)).toBe('spin');
    expect(await spinner.evaluate((el) => getComputedStyle(el).animationDuration)).toBe('1s');
    expect(await page.getByTestId('slide-box').evaluate((el) => getComputedStyle(el).transitionProperty)).toContain('transform');
    await expect(page.getByTestId('ago')).toHaveText('5 minutes ago');
    await expect(page.getByTestId('frames')).toBeVisible();
    await expect(page.locator('video')).toBeVisible();
    await expect(page.getByTestId('timed-message')).toBeVisible();
  });

  test('"Move the box" moves it with the transition', async ({ page }) => {
    await page.goto('/animations');
    await page.getByRole('button', { name: 'Move the box' }).click();
    await expect.poll(() => page.getByTestId('slide-box').evaluate((el) => getComputedStyle(el).transform)).toBe('matrix(1, 0, 0, 1, 120, 0)');
  });

  test('the timed message hides after 3 seconds', async ({ page }) => {
    const start = new Date('2026-12-01T10:00:00Z');
    await page.clock.install({ time: start });
    await page.clock.pauseAt(new Date(start.getTime() + 1000));
    await page.goto('/animations');
    await expect(page.getByTestId('timed-message')).toBeVisible();
    await page.clock.runFor(2900);
    await expect(page.getByTestId('timed-message')).toBeVisible();
    await page.clock.runFor(200);
    await expect(page.getByTestId('timed-message')).toBeHidden();
  });

  test('the canvas is drawn on animation frames and the worker\'s timer ticks', async ({ page }) => {
    await page.goto('/animations');
    await expect.poll(() => page.getByTestId('frames').getAttribute('data-frames').then(Number)).toBeGreaterThan(5);
    await expect.poll(() => page.getByTestId('worker-ticks').textContent().then(Number), { timeout: 5000 }).toBeGreaterThan(1);
  });
});
