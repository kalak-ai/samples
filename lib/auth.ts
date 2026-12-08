// next-auth, set up the way its documentation shows: a password sign-in and an outside OpenID provider.
import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { findUser, testPassword, type Role } from './users';

// The outside provider is a stand-in on its own address (stand-ins/provider.mjs).
export const providerUrl = process.env.PROVIDER_URL ?? 'http://localhost:3010';

// A session lasts ten minutes; the account page warns five minutes before it ends.
export const sessionSeconds = 10 * 60;

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET ?? 'sample-shop-local-only',
  session: { strategy: 'jwt', maxAge: sessionSeconds },
  pages: { signIn: '/sign-in' },
  providers: [
    CredentialsProvider({
      id: 'credentials',
      name: 'Email and password',
      credentials: { email: {}, password: {} },
      // A wrong email or password returns nothing: next-auth answers 401 and the form shows the error.
      authorize: async (credentials) => {
        const user = credentials?.email ? findUser(credentials.email) : undefined;
        if (!user || credentials?.password !== testPassword) return null;
        return { id: user.id, name: user.name, email: user.email, role: user.role };
      },
    }),
    {
      id: 'sample-id',
      name: 'Sample ID',
      type: 'oauth',
      idToken: true,
      checks: ['pkce', 'state'],
      wellKnown: `${providerUrl}/.well-known/openid-configuration`,
      authorization: { params: { scope: 'openid profile email' } },
      clientId: 'sample-shop',
      clientSecret: 'sample-shop-stand-in',
      profile: (p: { sub: string; name?: string; email?: string }) => ({
        id: p.sub,
        name: p.name ?? p.sub,
        email: p.email ?? p.sub,
        role: 'member',
      }),
    },
  ],
  callbacks: {
    jwt: ({ token, user }) => {
      if (user) token.role = (user as { role?: Role }).role ?? 'member';
      return token;
    },
    session: ({ session, token }) => {
      if (session.user) (session.user as { role?: Role }).role = (token.role as Role) ?? 'member';
      return session;
    },
  },
};
