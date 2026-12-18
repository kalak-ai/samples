import { expect, test } from '@playwright/test';

test.describe('the home page', () => {
  test('has the heading, the total and four cards written out by hand', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Welcome back');
    await expect(page.locator('.total')).toHaveText('Total: 12 items');
    await expect(page.locator('.total strong')).toHaveText('12');
    const cards = page.locator('.card');
    await expect(cards).toHaveCount(4);
    await expect(cards.locator('h3')).toHaveText(['Ceramic Mug', 'Linen Apron', 'Oak Cutting Board', 'Copper Kettle']);
    for (const card of await cards.all()) {
      await expect(card.locator('img')).toBeVisible();
      expect(await card.locator('img').evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
      await expect(card.getByRole('button', { name: 'More' })).toBeVisible();
      await expect(card.getByRole('link', { name: 'View details' })).toBeVisible();
      expect(await card.evaluate((el) => getComputedStyle(el).paddingTop)).toBe('16px');
    }
  });

  test('a card\'s "More" opens its detail on the same page, and "View details" opens its page', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('.card').nth(1);
    await expect(card.locator('.card__detail')).toBeHidden();
    await card.getByRole('button', { name: 'More' }).click();
    await expect(card.locator('.card__detail')).toBeVisible();
    await expect(card.locator('.card__detail')).toHaveText('Handmade in small batches.');
    await expect(page.locator('.card__detail:visible')).toHaveCount(1);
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
    // The package defines its elements: the calendar draws its days in its own shadow root.
    expect(await page.evaluate(() => Boolean(customElements.get('calendar-date')))).toBe(true);
    await expect(page.locator('calendar-month').getByRole('button').first()).toBeVisible();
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
    await expect(page).toHaveURL('/');
    expect(await toast.evaluate((el) => getComputedStyle(el).transitionProperty)).toContain('transform');
  });

  test('has a canvas, a video, and an element added by the page\'s script after load', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#swatches')).toBeVisible();
    await expect(page.locator('video')).toBeVisible();
    await expect(page.locator('#late-banner')).toHaveText('Added by script after load');
    await expect(page.locator('#late-banner')).toHaveCount(1);
  });

  test('the hero fades in, and the status dot pulses with pulse-dot', async ({ page }) => {
    await page.goto('/');
    expect(await page.locator('.hero').evaluate((el) => getComputedStyle(el).animationName)).toBe('fade');
    expect(await page.locator('.status-dot').evaluate((el) => getComputedStyle(el).animationName)).toBe('pulse-dot');
  });

  test('has a link to https://example.com', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'example.com' })).toHaveAttribute('href', 'https://example.com');
  });

  test('a footer with "© Sample Shop" links to the main pages', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('footer')).toContainText('© Sample Shop');
    await expect(page.locator('footer a')).toHaveCount(3);
  });
});

test.describe('the Content-Security-Policy', () => {
  test("the page is served with script-src 'self': the inline script is refused, the page's own files run", async ({ page }) => {
    const refused = [];
    page.on('console', (message) => {
      if (message.type() === 'error' && /Content Security Policy/.test(message.text())) refused.push(message.text());
    });
    const response = await page.goto('/');
    expect(response.headers()['content-security-policy']).toBe("script-src 'self'");
    await expect(page.locator('#late-banner')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.dataset.inlineScript)).toBeUndefined();
    expect(refused.length).toBeGreaterThanOrEqual(1);
  });
});

test.describe('errors nobody handles', () => {
  test('"Throw an error" throws Boom, and "Reject a promise" rejects one nobody handles', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('/');
    await page.evaluate(() => {
      window.unhandled = [];
      window.addEventListener('unhandledrejection', (event) => window.unhandled.push(event.reason.message));
    });
    await page.getByRole('button', { name: 'Throw an error' }).click();
    await expect.poll(() => errors).toContain('Boom');
    await page.getByRole('button', { name: 'Reject a promise' }).click();
    await expect.poll(() => page.evaluate(() => window.unhandled)).toEqual(['Nobody handles this']);
  });
});

test.describe('sizes', () => {
  test('at 375px "Careers" is hidden and "Contact sales" too; the cards are in one column', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'Careers' })).toBeHidden();
    await expect(page.getByRole('link', { name: 'Contact sales' })).toBeHidden();
    const boxes = await page.locator('.card').evaluateAll((cards) => cards.map((c) => c.getBoundingClientRect().top));
    expect(new Set(boxes).size).toBe(4);
  });

  test('at 768px "Careers" shows and "Contact sales" does not', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 800 });
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'Careers' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Contact sales' })).toBeHidden();
  });

  test('from 1024px "Contact sales" shows and the four cards share a row', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 800 });
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'Contact sales' })).toBeVisible();
    const boxes = await page.locator('.card').evaluateAll((cards) => cards.map((c) => c.getBoundingClientRect().top));
    expect(new Set(boxes).size).toBe(1);
  });

  test('the heading\'s clamp() size is 28px at 375px and 48px at 1920px', async ({ page }) => {
    const size = () => page.locator('h1').evaluate((el) => getComputedStyle(el).fontSize);
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('/');
    expect(await size()).toBe('28px');
    await page.setViewportSize({ width: 1920, height: 1000 });
    expect(await size()).toBe('48px');
  });

  test('a narrow card puts its actions under each other (the container query)', async ({ page }) => {
    const direction = () => page.locator('.card__actions').first().evaluate((el) => getComputedStyle(el).flexDirection);
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    expect(await direction()).toBe('column');
    await page.setViewportSize({ width: 1000, height: 800 });
    expect(await direction()).toBe('row');
  });
});

test.describe('no theme', () => {
  test('no stylesheet defines or uses a CSS variable, and there is no dark theme', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    const found = await page.evaluate(() => {
      const hits = [];
      const walk = (rules) => {
        for (const rule of rules) {
          if (rule.cssRules) walk(rule.cssRules);
          if (rule.conditionText?.includes('prefers-color-scheme')) hits.push(rule.cssText);
          if (!rule.style) continue;
          for (const name of rule.style) {
            if (name.startsWith('--') || rule.style.getPropertyValue(name).includes('var(')) hits.push(rule.cssText);
          }
        }
      };
      for (const sheet of document.styleSheets) walk(sheet.cssRules);
      return { sheets: document.styleSheets.length, hits };
    });
    expect(found.sheets).toBeGreaterThan(0);
    expect(found.hits).toEqual([]);
    const background = await page.getByRole('button', { name: 'Create account' }).evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(background).toBe('rgb(37, 99, 235)');
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(255, 255, 255)');
  });
});

test.describe('the other pages', () => {
  test('/about has the careers section the "Careers" link points to', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL('/about');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('About Sample Shop');
    await expect(page.locator('#careers')).toHaveText('Careers');
  });

  test('each product has its own page', async ({ page }) => {
    for (const [slug, title, price] of [
      ['ceramic-mug', 'Ceramic Mug', '$18'],
      ['linen-apron', 'Linen Apron', '$32'],
      ['oak-cutting-board', 'Oak Cutting Board', '$45'],
      ['copper-kettle', 'Copper Kettle', '$60'],
    ]) {
      await page.goto(`/products/${slug}`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
      await expect(page.locator('main')).toContainText(price);
      await expect(page.locator('main')).toContainText('Handmade in small batches.');
    }
  });

  test('an unknown address answers 404', async ({ page }) => {
    const response = await page.goto('/products/no-such-thing');
    expect(response.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
  });

  test('/animations has its keyframe animation, transition, timers, canvas, video and worker', async ({ page }) => {
    await page.goto('/animations');
    const spinner = page.locator('.spinner');
    expect(await spinner.evaluate((el) => getComputedStyle(el).animationDuration)).toBe('1s');
    await page.getByRole('button', { name: 'Move the box' }).click();
    await expect(page.locator('.slide-box')).toHaveClass(/slide-box--moved/);
    expect(await page.locator('.slide-box').evaluate((el) => getComputedStyle(el).transitionProperty)).toBe('transform');
    await expect(page.locator('.ago')).toHaveText('5 minutes ago');
    await expect(page.getByText('This message hides after 3 seconds')).toBeVisible();
    await expect(page.getByText('This message hides after 3 seconds')).toBeHidden({ timeout: 5000 });
    await expect.poll(async () => Number(await page.locator('.worker-ticks').textContent())).toBeGreaterThan(0);
    await expect.poll(async () => Number(await page.locator('.frames').getAttribute('data-frames'))).toBeGreaterThan(5);
    await expect(page.locator('video')).toBeVisible();
  });
});
