import { expect, test } from '@playwright/test';
import { admin, member, signIn } from './helpers.js';

test('the account page is behind the sign-in: without a session it sends the visitor to /sign-in', async ({ page }) => {
  await page.goto('/account');
  await expect(page).toHaveURL('/sign-in');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Sign in');
  await expect(page.getByRole('link', { name: 'your account', exact: true })).toHaveAttribute('href', '/account');
});

test('the header links to the account, and the sign-in page is a third route reached from it', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Your account' }).click();
  await expect(page).toHaveURL('/sign-in');
});

test('signing in with the form shows the person\'s name, loaded from GET /api/me', async ({ page }) => {
  const me = page.waitForResponse((r) => r.url().endsWith('/api/me') && r.status() === 200);
  await signIn(page);
  expect(await (await me).json()).toEqual({ name: member.name, email: member.email, role: 'member' });
});

test('a wrong password is refused by the server, and the form says so', async ({ page }) => {
  await page.goto('/sign-in');
  const form = page.getByRole('form', { name: 'Sign in' });
  await form.getByLabel('Email').fill(member.email);
  await form.getByLabel('Password').fill('wrong-password');
  const answer = page.waitForResponse((r) => r.url().includes('/api/auth/callback/credentials'));
  await form.getByRole('button', { name: 'Sign in' }).click();
  expect((await answer).status()).toBe(401);
  await expect(form.getByRole('alert')).toHaveText('Wrong email or password.');
  await expect(page).toHaveURL('/sign-in');
});

test('only an admin sees the "Admin" link', async ({ browser }) => {
  for (const [account, shown] of [[member, false], [admin, true]]) {
    const context = await browser.newContext();
    const page = await context.newPage();
    await signIn(page, account);
    await expect(page.getByRole('link', { name: 'Admin' })).toHaveCount(shown ? 1 : 0);
    await context.close();
  }
});

test('the role comes from the API, so an answer with role admin shows the link', async ({ page }) => {
  await signIn(page);
  await page.route('**/api/me', (route) => route.fulfill({ json: { name: member.name, email: member.email, role: 'admin' } }));
  await page.reload();
  await expect(page.getByRole('link', { name: 'Admin' })).toBeVisible();
});

test('"Your session expires in 5 minutes" is shown by a timer five minutes after sign-in', async ({ page }) => {
  await page.clock.install();
  await signIn(page);
  await expect(page.getByTestId('session-notice')).toHaveCount(0);
  await page.clock.fastForward('04:50');
  await expect(page.getByTestId('session-notice')).toHaveCount(0);
  await page.clock.fastForward('00:15');
  await expect(page.getByTestId('session-notice')).toHaveText('Your session expires in 5 minutes');
});

test('signing out goes back to the sign-in page', async ({ page }) => {
  await signIn(page);
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page).toHaveURL('/sign-in');
  await page.goto('/account');
  await expect(page).toHaveURL('/sign-in');
});

test.describe('the outside provider, Sample ID', () => {
  test.afterEach(async ({ request }) => {
    await request.get('http://localhost:3010/stand-in/second-step?on=0');
  });

  test('signs in on its own site and comes back to the account page', async ({ page }) => {
    await page.goto('/sign-in');
    await page.getByRole('button', { name: 'Sign in with Sample ID' }).click();
    await expect(page).toHaveURL(/^http:\/\/localhost:3010\/interaction\//);
    await page.getByLabel('Email').fill('lin.clark@example.test');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL('http://localhost:3000/account');
    await expect(page.getByTestId('user-name')).toHaveText('Lin Clark');
  });

  test('refuses to be shown in a frame', async ({ request }) => {
    const answer = await request.get('http://localhost:3010/.well-known/openid-configuration');
    expect(answer.headers()['x-frame-options']).toBe('DENY');
  });

  test('can be set to ask for a second step, a code', async ({ page, request }) => {
    expect(await (await request.get('http://localhost:3010/stand-in/second-step?on=1')).json()).toEqual({ secondStep: true });
    await page.goto('/sign-in');
    await page.getByRole('button', { name: 'Sign in with Sample ID' }).click();
    await expect(page).toHaveURL(/^http:\/\/localhost:3010\/interaction\//);
    await page.getByLabel('Email').fill('lin.clark@example.test');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Enter your code');
    await page.getByLabel('Code').fill('000000');
    await page.getByRole('button', { name: 'Verify' }).click();
    await expect(page.getByRole('alert')).toHaveText('That code is wrong.');
    await page.getByLabel('Code').fill('123456');
    await page.getByRole('button', { name: 'Verify' }).click();
    await expect(page).toHaveURL('http://localhost:3000/account');
    await expect(page.getByTestId('user-name')).toHaveText('Lin Clark');
  });
});
