import { expect, test } from '@playwright/test';

const cards = (page) => page.getByTestId('product-card');

test.describe('the home page', () => {
  test('has the heading, the total and four cards made by one element', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Welcome back');
    await expect(page.getByTestId('total')).toHaveText('Total: 12 items');
    await expect(page.getByTestId('total').locator('strong')).toHaveText('12');
    await expect(cards(page)).toHaveCount(4);
    await expect(cards(page).locator('h3')).toHaveText(['Ceramic Mug', 'Linen Apron', 'Oak Cutting Board', 'Copper Kettle']);
    const classes = new Set();
    for (const card of await cards(page).all()) {
      await expect(card.locator('img')).toBeVisible();
      await expect(card.getByRole('button', { name: 'More' })).toBeVisible();
      await expect(card.getByRole('link', { name: 'View details' })).toBeVisible();
      expect(await card.evaluate((el) => getComputedStyle(el).paddingTop)).not.toBe('0px');
      classes.add(await card.getAttribute('class'));
    }
    // One element: every card has the same class from the same CSS module.
    expect(classes.size).toBe(1);
    expect([...classes][0]).toMatch(/card/);
  });

  test('a card\'s "More" opens its detail on the same page, and "View details" opens its page', async ({ page }) => {
    await page.goto('/');
    const card = cards(page).nth(1);
    await card.getByRole('button', { name: 'More' }).click();
    await expect(card.getByText('Handmade in small batches.')).toBeVisible();
    await expect(page).toHaveURL('/');
    await card.getByRole('link', { name: 'View details' }).click();
    await expect(page).toHaveURL('/products/linen-apron');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Linen Apron');
  });

  test('has the form, the search field and the date picker from a package', async ({ page }) => {
    await page.goto('/');
    const form = page.getByRole('form', { name: 'Create an account' });
    await expect(form.getByRole('heading')).toHaveText('Create an account');
    await expect(form.getByLabel('Name')).toBeVisible();
    await expect(form.getByLabel('Email')).toHaveAttribute('required', '');
    await expect(form.getByLabel('Email')).toHaveAttribute('type', 'email');
    await expect(form.getByLabel('Password')).toHaveAttribute('type', 'password');
    await expect(form.getByRole('button', { name: 'Create account' })).toBeVisible();
    await expect(page.getByLabel('Search')).toHaveAttribute('placeholder', 'Search products');
    await expect(page.locator('.rdp-root')).toBeVisible();
  });

  test('sending the form shows the "Saved" toast, which comes in with a CSS transition', async ({ page }) => {
    await page.goto('/');
    const form = page.getByRole('form', { name: 'Create an account' });
    await form.getByLabel('Name').fill('Ada');
    await form.getByLabel('Email').fill('ada@example.com');
    await form.getByLabel('Password').fill('secret');
    await form.getByRole('button', { name: 'Create account' }).click();
    const toast = page.getByRole('status').filter({ hasText: 'Saved' });
    await expect(toast).toHaveAttribute('data-shown', 'true');
    await expect.poll(() => toast.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
    expect(await toast.evaluate((el) => getComputedStyle(el).transitionProperty)).toContain('transform');
  });

  test('has a chart drawn on a canvas, a video, and an element added by the page\'s script after load', async ({ page }) => {
    await page.goto('/');
    const chart = page.getByLabel('Sales this month, by product');
    await expect(chart).toBeVisible();
    await expect(chart).toHaveAttribute('data-drawn', 'true');
    await expect(page.locator('video')).toBeVisible();
    await expect(page.locator('#late-banner')).toHaveText('Added by script after load');
    expect(await page.locator('#late-banner').count()).toBe(1);
  });

  test('the hero fades in with a keyframe animation, and the status dot pulses, each by its own name', async ({ page }) => {
    await page.goto('/');
    expect(await page.getByTestId('hero').evaluate((el) => getComputedStyle(el).animationName)).toBe('fade');
    const dot = page.locator('header [aria-hidden="true"]').first();
    expect(await dot.evaluate((el) => getComputedStyle(el).animationName)).toBe('pulse-dot');
    await expect(page.locator('header')).toContainText('Store open');
  });

  test('a shared footer links to the main pages on every page', async ({ page }) => {
    for (const path of ['/', '/about', '/animations', '/products/ceramic-mug']) {
      await page.goto(path);
      await expect(page.locator('header')).toContainText('Sample Shop');
      await expect(page.locator('footer')).toContainText('© Sample Shop');
      await expect(page.locator('footer a')).not.toHaveCount(0);
    }
  });
});

test.describe('the theme', () => {
  test('the buttons\' background comes from --color-primary', async ({ page }) => {
    await page.goto('/');
    const button = page.getByRole('button', { name: 'Create account' });
    expect(await button.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(37, 99, 235)');
    await page.evaluate(() => document.documentElement.style.setProperty('--color-primary', '#1d4ed8'));
    expect(await button.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(29, 78, 216)');
  });

  test('has a dark value', async ({ browser }) => {
    const bgOf = async (colorScheme) => {
      const context = await browser.newContext({ colorScheme });
      const page = await context.newPage();
      await page.goto('/');
      const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
      await context.close();
      return bg;
    };
    expect(await bgOf('light')).toBe('rgb(255, 255, 255)');
    expect(await bgOf('dark')).toBe('rgb(15, 23, 42)');
  });

  test('turns animations off under the reduced-motion setting', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto('/');
    expect(await page.getByTestId('hero').evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
    await context.close();
  });
});

test.describe('sizes', () => {
  test('"Contact sales" shows only at 1024 pixels wide and up', async ({ page }) => {
    const contact = page.getByRole('link', { name: 'Contact sales' });
    await page.setViewportSize({ width: 1024, height: 800 });
    await page.goto('/');
    await expect(contact).toBeVisible();
    await page.setViewportSize({ width: 1023, height: 800 });
    await expect(contact).toBeHidden();
  });

  test('"Careers" shows only in the wide layout and is hidden at 375', async ({ page }) => {
    const careers = page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Careers' });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await expect(careers).toBeVisible();
    await page.setViewportSize({ width: 375, height: 800 });
    await expect(careers).toBeHidden();
  });

  test('the card list has one, two and four columns at the two breakpoints', async ({ page }) => {
    const columns = () =>
      page.getByTestId('card-list').evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);
    await page.goto('/');
    await page.setViewportSize({ width: 375, height: 800 });
    expect(await columns()).toBe(1);
    await page.setViewportSize({ width: 800, height: 800 });
    expect(await columns()).toBe(2);
    await page.setViewportSize({ width: 1280, height: 800 });
    expect(await columns()).toBe(4);
  });
});
