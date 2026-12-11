# Sample app: sveltekit-scss

A small shop ("Sample Shop") written with SvelteKit, styled with SCSS, with its theme values kept as SCSS variables in one partial. Page checks and flow checks run against it (`build/test-environment.md`, "The sample apps"). It holds the same content as the other sample apps (`fixtures/apps/shared-content.md`), so a check can name the same element on each.

## Run it

Node 22.17 or newer.

    npm ci           # install
    npm run build    # build into build/ (adapter-node)
    npm start        # serve the build on http://localhost:3000 (PORT=4173 npm start for another port)
    npm run dev      # or: the development server with hot reload, on http://localhost:5174

## Its own check

    npm run build
    npm test         # starts the built server and checks every page and the built styles

The app has no tests of its own (`build/test-environment.md` says `sveltekit-scss` has none). `npm test` is only the fixture's own check from `build/worker.md`, written with Node's built-in test runner and no test framework, so the app still looks like a project with no tests.

## What is where

| What | Where |
|---|---|
| Theme values: colours (`$color-primary: #2563eb`, the buttons' background), the spacing scale `$space-1` to `$space-8`, fonts, sizes, radii, a shadow, the breakpoints map, and the dark values | `src/lib/styles/_variables.scss` |
| The breakpoint mixin `from(md)` (768 px) and `from(lg)` (1024 px) | `src/lib/styles/_mixins.scss` |
| Page styles, buttons and fields; the dark-mode value under `prefers-color-scheme: dark`; the keyframes `fade-up`, `pulse-dot`, `spin` and `reveal` | `src/lib/styles/global.scss` |
| The shared layout: header, page, footer | `src/routes/+layout.svelte` |
| The header: main navigation (Home, About, Animations, and Careers hidden below 768 px), the status dot with `pulse-dot` by "Store open", the search field, the menu that opens ("Menu"), the button "Request a demo" shown only from 768 px (RD-01.05: a click on it does nothing on a narrower size), "Contact sales" shown only from 1024 px | `src/lib/Header.svelte` |
| The footer, a locked region through `CODEOWNERS`. Its links never wrap, so it overflows at 375 px on purpose (a flaw that is there before any change) | `src/lib/Footer.svelte`, `CODEOWNERS` |
| The product card (title, image, padding `$space-4`, "More" opening the detail on the same page, "View details" link). Each card sits in its own container (`container: card`); under 400 px the card switches to its narrow layout and its title takes the fluid size `clamp(18px, 0.9rem + 1vw, 24px)`. Its price colour `#b45309` is the one fixed colour written outside the theme | `src/lib/Card.svelte` |
| The four products and the detail text | `src/lib/data/products.js` |
| Home: the hero with the keyframe animation `fade-up` (600 ms, from `translateY(20px)` to `0`) and a video; "Welcome back"; "Total: <strong>12</strong> items"; the card list made by one `{#each}`; the form "Create an account"; the "Size guide" dialog; a canvas; the section "From our workshop" with a scroll-driven animation (`animation-timeline: view()`); "Throw an error" and "Reject a promise" | `src/routes/+page.svelte` |
| The element from an installed package: a dialog from `bits-ui` with its own "Close" button | `src/lib/SizeGuide.svelte` |
| The toast "Saved", shown with a CSS transition after the form is sent | `src/lib/Toast.svelte` |
| The element added by script after load ("Added by script after load") | `src/hooks.client.js` |
| `/about`, `/pricing`, `/products/<slug>` (an unknown slug gives 404), linked between each other | `src/routes/` |
| `/animations`: a 1-second keyframe animation, a transition ("Move the box"), a message hidden by a 3-second timer, "Updated 5 minutes ago", a canvas drawn on each frame, a video, and "Worker ticks: n" from a timer in a worker | `src/routes/animations/+page.svelte`, `src/lib/clock-worker.js` |
| A heavy image (2400 × 1500 px, about 3.5 MB, deliberately not compressible) that no page uses: a change that shows it as a card or detail image takes the Largest Contentful Paint past its budget and the image weight past the `image` budget (QA-02.03) | `static/images/workshop-heavy.jpg` |
| The performance budget, in Lighthouse's budget format (Largest Contentful Paint 2500 ms among others) | `budget.json` |
| Two breakpoints written with the SCSS mixin | the `<style lang="scss">` blocks of the `.svelte` files |

## Notes

- SvelteKit 3 no longer has `$lib`; the app imports `#lib/...`, mapped in the `imports` of `package.json`. SvelteKit's options are passed to `sveltekit()` in `vite.config.js` (there is no `svelte.config.js` in SvelteKit 3).
- The SCSS files import the partial by relative path (`@use '../lib/styles/variables' as *;`), so the source of every value can be followed without a build setting.
- `typescript` 6 is pinned because SvelteKit 3 refuses TypeScript 7, which the repository's root installs.
- `overrides` keeps one copy of `@sveltejs/kit`: `bits-ui` would otherwise bring an older one with known security advisories.
- Nothing turns animations off under `prefers-reduced-motion`, so a check can add a slide-in with no reduced-motion rule and find it missing.
