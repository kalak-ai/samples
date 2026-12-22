# Sample app: plain-html-css

A small shop ("Sample Shop") written as plain HTML and CSS, with a little plain JavaScript and **no build step**: every page is a file in this folder and is served exactly as written. It is the case with no build to add markers to. Page checks and flow checks run against it (`build/test-environment.md`, "The sample apps"), and it holds the same content as the other sample apps (`../shared-content.md`), so a check can name the same element on each.

## Run it

Node 22 or newer.

    npm ci            # install: the date picker package, and Playwright for the tests
    npm run build     # does nothing: there is no build step (it is there so every sample app runs the same way)
    npm start         # serve the pages on http://localhost:4175 (PORT=... to change it)

`server.mjs` is a small server made with Node's own modules. It serves the pages under clean addresses (`/about` is `about/index.html`) and adds one header to every answer: `Content-Security-Policy: script-src 'self'`.

## Test it

    npx playwright install chromium  # once, unless a Chromium is already there (see below)
    npm test                         # what the files and the server hold (Node's test runner), then page tests (Playwright)

The page tests start the server on port 4175 themselves. To use a Chromium that is already installed, give its path: `PLAYWRIGHT_CHROMIUM=/path/to/chromium npm test`.

## What is where

| What | Where |
|---|---|
| Theme values in `:root`: colours (`--color-primary: #2563eb`, the buttons' background among them), the spacing scale `--space-1` to `--space-8`, fonts, radii, a shadow. One theme only: no dark values | `css/theme.css` |
| Every page's styles: buttons, fields, header, cards, form, toast. The two breakpoints as plain media queries, 768px and 1024px (the card list has 1, 2 and 4 columns). No container query: a narrow card puts its actions under each other through one media query that lists the screen widths where the card is under 400px (a container query there made the page's layout shift differ by about 0.007 from load to load in Chromium). One `clamp()` font size (the home heading, 28px at 375px to 48px from about 1067px). The card's price colour `#b45309` is a fixed colour written outside the theme, used once; `#7c3aed` is another, used three times in three rules at the end of the file (`.note`, `.badge`, `.rule`, no page uses these classes), so a check can turn a colour used three times into a token (TH-01.03). The test environment's branch `app/plain-html-css` of `kalak-ai/samples` must hold this same file | `css/styles.css` |
| The footer's styles; the footer is a locked region through `CODEOWNERS` | `css/footer.css`, `CODEOWNERS` |
| "Welcome back"; "Total: <strong>12</strong> items"; the hero with its `fade` animation and a video; the search field; the four product cards written out by hand (title, image, padding, "More" opening the detail on the same page, "View details" link); the form "Create an account"; the date picker from the package `cally`; a canvas; "Throw an error" and "Reject a promise"; a link to `https://example.com`; the toast "Saved"; the one inline script | `index.html` |
| The home page's script: "More", the form and its toast, the canvas, the two errors, and the element added after load ("Added by script after load") | `js/home.js` |
| The header, on every page: main navigation (Home, About, Animations, and Careers hidden below 768px), the status dot with the `pulse-dot` animation, "Contact sales" shown only from 1024px | each page |
| `/about` (with `#careers`), `/products/<slug>`, and the page for unknown addresses | `about/index.html`, `products/<slug>/index.html`, `404.html` |
| `/animations`: a 1-second keyframe animation, a transition ("Move the box"), a message hidden by a 3-second timer, "Updated 5 minutes ago", a canvas drawn on each frame, a video, and "Worker ticks: n" from a timer in a worker | `animations/index.html`, `css/animations.css`, `js/animations.js`, `js/clock-worker.js` |
| Images and the video | `images/`, `media/` |

## Where it differs from the other sample apps

These follow `build/test-environment.md`:

- **No shared layout.** The header and the footer are written out in each page. `CODEOWNERS` locks files, not parts of a file, so the file it can lock for the footer is `css/footer.css`. The footer's markup in each page is the locked region a setting in the tool would name (Q-010: a lock comes from `CODEOWNERS` or from the project's settings).
- **The cards are written out by hand**, not made by a loop: each card's source is its own lines in `index.html`.
- **One theme only**, no dark values.
- **One `clamp()` font size, and no container query** (see above; the container query is on `sveltekit-scss`).
- **A link to `https://example.com`.**
- **Served with `Content-Security-Policy: script-src 'self'`, with one inline script.** The browser refuses the inline script in `index.html` (it would set `data-inline-script="ran"` on `<html>`); the scripts loaded from the app's own files run.
- **The element from an installed package** is the calendar of `cally`, a set of web elements. With no build, the browser loads the package's own file: the server answers `/vendor/cally.js` with `node_modules/cally/dist/cally.js`, untouched.
