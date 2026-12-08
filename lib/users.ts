// The shop's test accounts. Both use the password "sample-password".
export type Role = 'member' | 'admin';
export type User = { id: string; email: string; name: string; role: Role };

export const testPassword = 'sample-password';

export const users: User[] = [
  { id: 'u1', email: 'tester@example.test', name: 'Ada Lovelace', role: 'member' },
  { id: 'u2', email: 'admin@example.test', name: 'Grace Hopper', role: 'admin' },
];

export const findUser = (email: string) => users.find((u) => u.email === email.trim().toLowerCase());
