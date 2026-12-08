import { expect, test } from '@playwright/test';

test('the main navigation links to /about', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveURL('/about');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('About Sample Shop');
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Home' }).click();
  await expect(page).toHaveURL('/');
});

test('/about opens directly', async ({ page }) => {
  await page.goto('/about');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('About Sample Shop');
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
    const spinner = page.locator('.spinner');
    expect(await spinner.evaluate((el) => getComputedStyle(el).animationName)).toBe('spin');
    expect(await spinner.evaluate((el) => getComputedStyle(el).animationDuration)).toBe('1s');
    expect(await page.locator('.slide-box').evaluate((el) => getComputedStyle(el).transitionProperty)).toContain('transform');
    await expect(page.locator('.ago')).toHaveText('5 minutes ago');
    await expect(page.locator('canvas.frames')).toBeVisible();
    await expect(page.locator('video')).toBeVisible();
    await expect(page.locator('.timed-message')).toBeVisible();
  });

  test('the timed message hides after 3 seconds', async ({ page }) => {
    const start = new Date('2026-12-01T10:00:00Z');
    await page.clock.install({ time: start });
    await page.clock.pauseAt(new Date(start.getTime() + 1000));
    await page.goto('/animations');
    await expect(page.locator('.timed-message')).toBeVisible();
    await page.clock.runFor(2900);
    await expect(page.locator('.timed-message')).toBeVisible();
    await page.clock.runFor(200);
    await expect(page.locator('.timed-message')).toBeHidden();
  });

  test('the canvas is drawn on animation frames and the worker\'s timer ticks', async ({ page }) => {
    await page.goto('/animations');
    await expect.poll(() => page.locator('canvas.frames').getAttribute('data-frames').then(Number)).toBeGreaterThan(5);
    await expect.poll(() => page.locator('.worker-ticks').textContent().then(Number), { timeout: 5000 }).toBeGreaterThan(1);
  });
});

test.describe('the languages', () => {
  test('follow the browser\'s language, and Arabic is laid out right to left', async ({ browser }) => {
    const context = await browser.newContext({ locale: 'ar' });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('.basket')).toHaveText('لديك 3 عناصر');
    await context.close();
  });

  test('can be chosen in the header, and the choice is in the address', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Language').selectOption('de');
    await expect(page).toHaveURL('/?lang=de');
    await expect(page.locator('.basket')).toHaveText('Sie haben 3 Artikel');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  });

  test('the key missing in Arabic falls back to English', async ({ page }) => {
    await page.goto('/?lang=ar');
    await expect(page.locator('.hero__cta')).toHaveText('Shop the collection');
  });

  for (const [lang, overflows] of [['en', false], ['de', true], ['ar', false]]) {
    test(`the hero's line ${overflows ? 'overflows' : 'fits'} at 375 pixels in ${lang}`, async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 800 });
      await page.goto(`/?lang=${lang}`);
      const tagline = page.locator('.hero__tagline');
      expect(await tagline.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(overflows);
    });
  }
});

test('the main navigation also links to /animations', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Animations' }).click();
  await expect(page).toHaveURL('/animations');
});

test.describe('the overlay and its control panel', () => {
  test('the overlay runs on --overlay-speed and --overlay-color', async ({ page }) => {
    await page.goto('/animations');
    const overlay = page.locator('.overlay');
    const read = () =>
      overlay.evaluate((el) => {
        const style = getComputedStyle(el);
        return {
          speed: style.getPropertyValue('--overlay-speed').trim(),
          color: style.getPropertyValue('--overlay-color').trim(),
          name: style.animationName,
          duration: style.animationDuration,
        };
      });
    expect(await read()).toEqual({ speed: '2s', color: '#7c3aed', name: 'overlay-sweep', duration: '2s' });
    await overlay.evaluate((el) => el.style.setProperty('--overlay-speed', '0.5s'));
    expect((await read()).duration).toBe('0.5s');
  });

  test('the page\'s own panel, made with lil-gui, sets them through its handlers', async ({ page }) => {
    await page.goto('/animations');
    const panel = page.locator('.overlay-panel .lil-gui');
    await expect(panel.locator('.lil-title')).toHaveText('Overlay');
    await expect(panel.locator('.lil-controller .lil-name')).toHaveText(['speed', 'color']);
    const speed = panel.locator('.lil-controller.lil-number input');
    await expect(speed).toHaveValue('2');
    await speed.fill('5');
    await speed.press('Enter');
    expect(await page.locator('.overlay').evaluate((el) => getComputedStyle(el).animationDuration)).toBe('5s');
  });
});
