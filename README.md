# Sample app: vue-vite-css-variables

A small shop ("Sample Shop") written with Vue single-file elements, built with Vite, with its theme values kept as CSS variables in `src/theme.css`. Page checks and flow checks run against it (`build/test-environment.md`, "The sample apps"). It holds the same content as the other sample apps, so a check can name the same element on each.

## Run it

Node 22 or newer.

    npm ci                           # install
    npm run build                    # build into dist/
    npm start                        # serve the build on http://localhost:4173
    npm run dev                      # or: the development server with hot reload, on http://localhost:5173

## Test it

    npx playwright install chromium  # once, unless a Chromium is already there (see below)
    npm test                         # unit tests (Vitest), then page tests (Playwright) against the build

The page tests build the app and start it on port 4173 themselves. To use a Chromium that is already installed, give its path: `PLAYWRIGHT_CHROMIUM=/path/to/chromium npm test`.

## What is where

| What | Where |
|---|---|
| Theme values: colours (`--color-primary: #2563eb`, used in 7 places, the buttons' background among them), the spacing scale `--space-1` to `--space-8`, fonts, radii, a shadow; the dark values under `prefers-color-scheme: dark` | `src/theme.css` |
| Buttons, fields, the page, and animations turned off under `prefers-reduced-motion` | `src/base.css` |
| The product card (title, image, padding, "More" opening the detail on the same page, "View details" link); its price colour `#b45309` is the one fixed colour written outside the theme | `src/Card.vue` |
| The four products and the detail text | `src/data/products.js` |
| The list of cards, made by one `v-for`; "Welcome back"; "Total: <strong>12</strong> items"; the hero with its `fade` animation and a video; the search field; the form "Create an account"; the date picker from the package `@vuepic/vue-datepicker`; a canvas; "Throw an error" and "Reject a promise" | `src/pages/HomePage.vue` |
| The toast "Saved", shown with a CSS transition after the form is sent | `src/Toast.vue` |
| A `Badge` element that nothing uses yet, for checks that insert it | `src/Badge.vue` |
| The header: main navigation (Home, About, Animations, and Careers hidden below 768 px), the status dot with the `pulse-dot` animation, "You have {count} items", the language menu, "Contact sales" shown only from 1024 px | `src/AppHeader.vue` |
| The footer, a locked region through `CODEOWNERS` | `src/AppFooter.vue`, `CODEOWNERS` |
| The element added by script after load ("Added by script after load") | `src/main.js` |
| Translations with `vue-i18n`: English, German, Arabic. `basket.count` has a placeholder; the German hero line overflows at 375 px; `hero.cta` is missing in Arabic and falls back to English; Arabic is laid out right to left | `src/i18n.js`, `src/locales/` |
| The language: `?lang=en|de|ar` in the address, else the browser's language, else English | `src/i18n.js` |
| `/about`, `/products/<slug>` | `src/pages/` |
| `/animations`: a 1-second keyframe animation, a transition ("Move the box"), a message hidden by a 3-second timer, "Updated 5 minutes ago", a canvas drawn on each frame, a video, and "Worker ticks: n" from a timer in a worker | `src/pages/AnimationsPage.vue`, `src/clock-worker.js` |
| On `/animations`, an overlay whose animation runs on `--overlay-speed` (2s) and `--overlay-color` (`#7c3aed`), and its own control panel made with `lil-gui` ("speed", 0.5 to 10, and "color"), whose handlers set those properties | `src/pages/AnimationsPage.vue` |
| Two breakpoints as plain media queries, 768 px and 1024 px (the card list has 1, 2 and 4 columns) | the `<style>` blocks of the `.vue` files |

Errors nobody handles reach the browser, as they would without Vue (`app.config.throwUnhandledErrorInProduction` in `src/main.js`), so "Throw an error" gives an uncaught `Boom`.
