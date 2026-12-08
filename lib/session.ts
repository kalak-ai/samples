import { getServerSession } from 'next-auth';
import { authOptions, sessionSeconds } from './auth';
import type { Role } from './users';

export type SignedIn = { name: string; email: string; role: Role; expires: string };

// The signed-in person, or null.
export async function currentUser(): Promise<SignedIn | null> {
  const session = await getServerSession(authOptions);
  if (!session?.user) return null;
  const user = session.user as { name?: string; email?: string; role?: Role };
  // The session is renewed on each request, so it ends one full session length from now.
  const expires = new Date(Date.now() + sessionSeconds * 1000).toISOString();
  return { name: user.name ?? '', email: user.email ?? '', role: user.role ?? 'member', expires };
}
