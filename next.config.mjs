// Set up as for local development, as a team would have it. Nothing here knows about the tool.

// next-auth's address of the app, as its documentation asks for in development.
process.env.NEXTAUTH_URL ??= 'http://localhost:3000';

export default {
  devIndicators: false,
  // No AGENTS.md written by `next dev`: only react-vite-tailwind has a standards file, which a check looks for.
  agentRules: false,
  turbopack: { root: import.meta.dirname },
};
