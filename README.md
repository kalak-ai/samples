# samples

The sample project repository for [kalak-ai/blitz](https://github.com/kalak-ai/blitz). It is the Git host that Blitz's test environment points at, so the tool can be tried against real code in a real repository.

## What is here

Each sample app lives on its own branch, `app/<name>`, with the app at the root of the branch. `main` holds only this README.

| Branch | Framework | Styling |
|---|---|---|
| `app/react-vite-tailwind` | React 19, Vite, React Router | Tailwind 4 utility classes |
| `app/vue-vite-css-variables` | Vue 3 (single-file elements), Vite | CSS variables in `src/theme.css` |
| `app/sveltekit-scss` | SvelteKit | SCSS, theme values as variables in one partial |
| `app/next-css-modules-signed-in` | Next.js (App Router), TypeScript | CSS modules over CSS variables in `app/theme.css`; adds sign-in (next-auth), an account page, an API (`openapi.yaml`) and stand-ins for outside services |
| `app/plain-html-css` | Plain HTML, CSS and a little JavaScript, no build step | CSS |
| `app/plain-html-css-no-theme` | Same as `plain-html-css` | CSS with no theme values at all (the fixture for "the project has no theme") |

All six are the same small shop, "Sample Shop", with the same content, so a check can name the same element on each. `SHARED-CONTENT.md` on every branch lists it. Each app's own `README.md` says how to install, run and test it.

## Where the apps come from

The apps are copied from `fixtures/apps/<name>` in kalak-ai/blitz, plus `SHARED-CONTENT.md`. The fixtures there are the source of truth. When a fixture changes, it is copied to its branch again, so do not make lasting changes here by hand; make them in kalak-ai/blitz.

## Test runs write here

Blitz's flow checks treat each branch as a customer's project: they create sessions, push `blitz/` branches and open pull requests against the `app/<name>` branch. Expect branches and pull requests you did not make. This is the only repository tests may write to (kalak-ai/blitz `build/limits.md`). On one machine, the Blitz stack uses a local bare repository standing in for this one.
