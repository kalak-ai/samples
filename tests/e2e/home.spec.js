import { expect, test } from '@playwright/test';

test.describe('the home page', () => {
  test('has the heading, the total and four cards made by one loop', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Welcome back');
    await expect(page.locator('.total')).toHaveText('Total: 12 items');
    await expect(page.locator('.total strong')).toHaveText('12');
    const cards = page.locator('.card');
    await expect(cards).toHaveCount(4);
    await expect(cards.locator('h3')).toHaveText(['Ceramic Mug', 'Linen Apron', 'Oak Cutting Board', 'Copper Kettle']);
    for (const card of await cards.all()) {
      await expect(card.locator('img')).toBeVisible();
      await expect(card.getByRole('button', { name: 'More' })).toBeVisible();
      await expect(card.getByRole('link', { name: 'View details' })).toBeVisible();
      expect(await card.evaluate((el) => getComputedStyle(el).paddingTop)).not.toBe('0px');
    }
  });

  test('a card\'s "More" opens its detail on the same page, and "View details" opens its page', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('.card').nth(1);
    await card.getByRole('button', { name: 'More' }).click();
    await expect(card.locator('.card__detail')).toHaveText('Handmade in small batches.');
    await expect(page).toHaveURL('/');
    await card.getByRole('link', { name: 'View details' }).click();
    await expect(page).toHaveURL('/products/linen-apron');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Linen Apron');
  });

  test('has the form, the search field and the date picker from a package', async ({ page }) => {
    await page.goto('/');
    const form = page.locator('form.signup');
    await expect(form.getByRole('heading')).toHaveText('Create an account');
    await expect(form.getByLabel('Name')).toBeVisible();
    await expect(form.getByLabel('Email')).toHaveAttribute('required', '');
    await expect(form.getByLabel('Email')).toHaveAttribute('type', 'email');
    await expect(form.getByLabel('Password')).toHaveAttribute('type', 'password');
    await expect(form.getByRole('button', { name: 'Create account' })).toBeVisible();
    await expect(page.getByLabel('Search')).toHaveAttribute('placeholder', 'Search products');
    await expect(page.locator('.dp--main')).toBeVisible();
  });

  test('sending the form shows the "Saved" toast, which comes in with a CSS transition', async ({ page }) => {
    await page.goto('/');
    const form = page.locator('form.signup');
    await form.getByLabel('Name').fill('Ada');
    await form.getByLabel('Email').fill('ada@example.com');
    await form.getByLabel('Password').fill('secret');
    await form.getByRole('button', { name: 'Create account' }).click();
    const toast = page.locator('.toast');
    await expect(toast).toHaveText('Saved');
    await expect(toast).toHaveClass(/toast--shown/);
    expect(await toast.evaluate((el) => getComputedStyle(el).transitionProperty)).toContain('transform');
  });

  test('has a canvas, a video, and an element added by the page\'s script after load', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('canvas')).toBeVisible();
    await expect(page.locator('video')).toBeVisible();
    expect(await page.locator('#late-banner').count()).toBeLessThanOrEqual(1);
    await expect(page.locator('#late-banner')).toHaveText('Added by script after load');
  });

  test('the hero fades in with a keyframe animation, and the status dot pulses', async ({ page }) => {
    await page.goto('/');
    expect(await page.locator('.hero').evaluate((el) => getComputedStyle(el).animationName)).toBe('fade');
    expect(await page.locator('.status-dot').evaluate((el) => getComputedStyle(el).animationName)).toBe('pulse-dot');
  });

  test('a footer links to the main pages', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('footer')).toContainText('© Sample Shop');
    await expect(page.locator('footer a')).not.toHaveCount(0);
  });
});

test.describe('the theme', () => {
  test('the buttons\' background comes from --color-primary', async ({ page }) => {
    await page.goto('/');
    const bg = await page.getByRole('button', { name: 'Create account' }).evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(bg).toBe('rgb(37, 99, 235)');
    await page.evaluate(() => document.documentElement.style.setProperty('--color-primary', '#1d4ed8'));
    const after = await page.getByRole('button', { name: 'Create account' }).evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(after).toBe('rgb(29, 78, 216)');
  });

  test('has a dark theme', async ({ browser }) => {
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
    expect(await page.locator('.hero').evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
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
    const columns = () => page.locator('.card-list').evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);
    await page.goto('/');
    await page.setViewportSize({ width: 375, height: 800 });
    expect(await columns()).toBe(1);
    await page.setViewportSize({ width: 800, height: 800 });
    expect(await columns()).toBe(2);
    await page.setViewportSize({ width: 1280, height: 800 });
    expect(await columns()).toBe(4);
  });
});
