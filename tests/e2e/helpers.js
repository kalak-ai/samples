import { expect } from '@playwright/test';

export const member = { email: 'tester@example.test', password: 'sample-password', name: 'Ada Lovelace' };
export const admin = { email: 'admin@example.test', password: 'sample-password', name: 'Grace Hopper' };

// Signs in with the shop's own form and waits for the account page.
export async function signIn(page, account = member) {
  await page.goto('/sign-in');
  const form = page.getByRole('form', { name: 'Sign in' });
  await form.getByLabel('Email').fill(account.email);
  await form.getByLabel('Password').fill(account.password);
  await form.getByRole('button', { name: 'Sign in' }).click();
  await expect(page).toHaveURL('/account');
  await expect(page.getByTestId('user-name')).toHaveText(account.name);
}
