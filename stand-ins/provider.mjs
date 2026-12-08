// A stand-in for an outside sign-in provider ("Sample ID"): a real OpenID Connect server (node-oidc-provider)
// on its own address. As real providers do, it refuses to be shown in a frame and only sends people back to
// the address registered for the shop. Any email signs in. It can be set to ask for a second step, a code:
// start it with PROVIDER_SECOND_STEP=1, or switch it while it runs with GET /stand-in/second-step?on=1 (or on=0).
import { createServer } from 'node:http';
import Provider from 'oidc-provider';

export const secondStepCode = '123456';

const page = (title, body) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${title}</title>
<style>body{font:16px system-ui;max-width:360px;margin:48px auto}label,input,button{display:block;width:100%;margin-top:8px}</style>
</head><body><h1>${title}</h1>${body}</body></html>`;

const escape = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const readForm = (req) =>
  new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => (raw += chunk));
    req.on('end', () => resolve(new URLSearchParams(raw)));
  });

const nameOf = (email) => email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

export function startProvider({ port = 3010, appUrl = 'http://localhost:3000', secondStep = process.env.PROVIDER_SECOND_STEP === '1' } = {}) {
  const settings = { secondStep };
  const waiting = new Map(); // interaction id -> email, while the second step is asked

  const provider = new Provider(`http://localhost:${port}`, {
    clients: [
      {
        client_id: 'sample-shop',
        client_secret: 'sample-shop-stand-in',
        grant_types: ['authorization_code'],
        response_types: ['code'],
        redirect_uris: [`${appUrl}/api/auth/callback/sample-id`],
      },
    ],
    claims: { openid: ['sub'], profile: ['name'], email: ['email'] },
    conformIdTokenClaims: false,
    cookies: { keys: ['sample-id-stand-in'] },
    features: { devInteractions: { enabled: false } },
    interactions: { url: (ctx, interaction) => `/interaction/${interaction.uid}` },
    findAccount: (ctx, id) => ({ accountId: id, claims: () => ({ sub: id, email: id, name: nameOf(id) }) }),
  });
  provider.use(async (ctx, next) => {
    await next();
    ctx.set('X-Frame-Options', 'DENY');
    ctx.set('Content-Security-Policy', "frame-ancestors 'none'");
  });
  const oidc = provider.callback();

  const html = (res, status, body) => {
    res.writeHead(status, { 'content-type': 'text/html; charset=utf-8', 'x-frame-options': 'DENY', 'content-security-policy': "frame-ancestors 'none'" });
    res.end(body);
  };

  const finishLogin = (req, res, email) =>
    provider.interactionFinished(req, res, { login: { accountId: email } }, { mergeWithLastSubmission: false });

  async function interaction(req, res, uid, step) {
    const details = await provider.interactionDetails(req, res);
    if (details.prompt.name === 'consent') {
      // The shop is trusted: consent is given without asking.
      const grant = new provider.Grant({ accountId: details.session.accountId, clientId: details.params.client_id });
      grant.addOIDCScope(String(details.params.scope));
      const grantId = await grant.save();
      return provider.interactionFinished(req, res, { consent: { grantId } }, { mergeWithLastSubmission: true });
    }
    if (req.method === 'GET') {
      return html(res, 200, page('Sign in to Sample ID', `<form method="post" action="/interaction/${uid}/login">
<label>Email <input name="email" type="email" required autofocus></label><button>Continue</button></form>`));
    }
    const form = await readForm(req);
    if (step === 'login') {
      const email = form.get('email')?.trim().toLowerCase();
      if (!email) return html(res, 400, page('Sign in to Sample ID', '<p role="alert">An email is needed.</p>'));
      if (!settings.secondStep) return finishLogin(req, res, email);
      waiting.set(uid, email);
      return html(res, 200, page('Enter your code', `<p>We sent a code to ${escape(email)}.</p>
<form method="post" action="/interaction/${uid}/code"><label>Code <input name="code" inputmode="numeric" required autofocus></label><button>Verify</button></form>`));
    }
    if (step === 'code') {
      const email = waiting.get(uid);
      if (!email) return html(res, 400, page('Enter your code', '<p role="alert">Start again.</p>'));
      if (form.get('code') !== secondStepCode) {
        return html(res, 401, page('Enter your code', `<p role="alert">That code is wrong.</p>
<form method="post" action="/interaction/${uid}/code"><label>Code <input name="code" inputmode="numeric" required autofocus></label><button>Verify</button></form>`));
      }
      waiting.delete(uid);
      return finishLogin(req, res, email);
    }
    return html(res, 404, page('Not found', ''));
  }

  const server = createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/stand-in/second-step') {
      if (url.searchParams.has('on')) settings.secondStep = url.searchParams.get('on') === '1';
      res.writeHead(200, { 'content-type': 'application/json' });
      return res.end(JSON.stringify({ secondStep: settings.secondStep }));
    }
    const match = url.pathname.match(/^\/interaction\/([\w-]+)(?:\/(login|code))?$/);
    if (match) {
      interaction(req, res, match[1], match[2]).catch((error) => {
        console.log('provider error:', error.message);
        html(res, 400, page('Sign-in failed', `<p role="alert">${escape(error.message)}</p>`));
      });
      return undefined;
    }
    return oidc(req, res);
  });
  return new Promise((resolve) => server.listen(port, () => resolve(server)));
}
