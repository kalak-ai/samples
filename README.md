# Sample app: next-css-modules-signed-in

A small shop ("Sample Shop") written with Next.js and TypeScript (the App Router, pages rendered on the server), styled with CSS modules that take their values from CSS variables in `app/theme.css`. Page checks and flow checks run against it (`build/test-environment.md`, "The sample apps"). It holds the same content as the other sample apps (`fixtures/apps/shared-content.md`), so a check can name the same element on each.

Beyond what every sample app has, it has a sign-in (next-auth: the shop's own form, and an outside OpenID provider), an account page behind it, an API described by `openapi.yaml`, a live stream, and stand-ins for the services around it: the outside provider, a content system and a staging API.

## Run it

Node 22 or newer.

    npm ci                           # install
    npm run build                    # build into .next/
    npm run stand-ins                # in a second terminal: the stand-ins on 3010, 3020 and 3030
    npm start                        # serve the build on http://localhost:3000
    npm run dev                      # or: the development server with hot reload, on http://localhost:3000

Sign in at http://localhost:3000/sign-in with `tester@example.test` (role `member`) or `admin@example.test` (role `admin`), password `sample-password`, or with "Sign in with Sample ID" and any email. Without the stand-ins the shop still runs; the journal on `/about` says it is not available and Sample ID cannot be reached.

| Stand-in | Address | What |
|---|---|---|
| Sample ID, the outside sign-in provider | http://localhost:3010 | A real OpenID Connect server (`oidc-provider`). Refuses frames; any email signs in. It asks for a second step, the code `123456`, when started with `PROVIDER_SECOND_STEP=1` or after `GET /stand-in/second-step?on=1` (`on=0` turns it off) |
| The content system | http://localhost:3020 | `GET /content-types`, `GET /entries?type=story`, `GET /entries/<id>`: three stories, the shortest ("Tea"), the longest, and one with no summary |
| The staging API | http://localhost:3030 | `GET` and `POST /api/orders` and `GET /api/me` as in `openapi.yaml`, with other orders ("Staging order: …"), no sign-in, open to any site |

The app finds them through `PROVIDER_URL` and `CONTENT_URL`, which default to the addresses above.

## Test it

    npx playwright install chromium  # once, unless a Chromium is already there (see below)
    npm test                         # unit tests (Vitest), then page tests (Playwright) against the build

The page tests build the app and start it on port 3000, and the stand-ins, themselves. To use a Chromium that is already installed, give its path: `PLAYWRIGHT_CHROMIUM=/path/to/chromium npm test`.

## What is where

| What | Where |
|---|---|
| Theme values: colours (`--color-primary: #2563eb`, the buttons' background among its uses), the spacing scale `--space-1` to `--space-8`, fonts, radii, a shadow; the dark values under `prefers-color-scheme: dark` | `app/theme.css` |
| Buttons, fields, the page, and animations turned off under `prefers-reduced-motion` | `app/base.css` |
| The keyframe animations `pulse-dot`, `fade` and `spin`, and a class of the same name that runs each. They are global because a CSS module renames every animation it names; this way each keeps its own name in the page | `app/animations.css` |
| The shared layout: the header and the footer on every page, and the page's own script | `app/layout.tsx` |
| The header: the status dot with `pulse-dot` by "Store open", "Contact sales" shown only from 1024 px | `components/Header.tsx`, `components/Header.module.css` |
| The main navigation: Home, About, Animations, and Careers hidden below 768 px | `components/MainNav.tsx` |
| The footer "© Sample Shop", a locked region through `CODEOWNERS` | `components/Footer.tsx`, `CODEOWNERS` |
| The product card (title, image, padding, "More" opening the detail on the same page, "View details" link); its price colour `#b45309` is the one fixed colour written outside the theme | `components/ProductCard.tsx`, `components/ProductCard.module.css` |
| The four products and the detail text | `lib/products.ts` |
| The home page: the hero with its `fade` animation and a video, "Welcome back", "Total: <strong>12</strong> items", the search field, the four cards made by one `map`, and the sections below | `app/page.tsx`, `app/home.module.css` |
| The form "Create an account", and the toast "Saved" shown with a CSS transition after it is sent | `components/SignupForm.tsx`, `components/Toast.tsx` |
| A date picker from an installed package, `react-day-picker` | `components/VisitPicker.tsx` |
| A bar chart drawn on a `<canvas>` | `components/SalesChart.tsx` |
| "Throw an error" (throws `Error("Boom")`) and "Reject a promise" (a rejection nobody handles) | `components/ErrorButtons.tsx` |
| A `Badge` element that nothing uses yet, for checks that insert it | `components/Badge.tsx` |
| The element added by script after load ("Added by script after load"), outside anything React renders | `public/late-banner.js`, loaded with `next/script` |
| `/about`, `/products/<slug>` (built ahead for the four products) | `app/about/`, `app/products/[slug]/` |
| `/animations`: a 1-second keyframe animation, a transition ("Move the box"), a message hidden by a 3-second timer, "Updated 5 minutes ago", a canvas drawn on each frame, a video, and "Worker ticks: n" from a timer in a worker | `app/animations/`, `public/clock-worker.js` |
| Two breakpoints as plain media queries, 768 px and 1024 px, in the CSS modules (the card list has 1, 2 and 4 columns) | `*.module.css` |
| `/sign-in`: the shop's own form (Email, Password, "Sign in") and "Sign in with Sample ID". A wrong email or password is refused by the server with 401, and the form shows "Wrong email or password." (`submit` in the form) | `app/sign-in/`, `components/SignInForm.tsx`, `lib/auth.ts`, `lib/users.ts` |
| `/account`, behind the sign-in: without a session it redirects to `/sign-in`. "Signed in as <name>" with the name loaded from `GET /api/me`; the "Admin" link only for the role `admin`; "Sign out"; a heading "Your details" with no data, and a list "Recent orders" of three items written out by hand (`components/RecentOrders.tsx`), for binding to data (DA-02), and a line that counts the first page of orders, loaded into a state by an effect (`components/OrdersSummary.tsx`), the way the shop loads data into a component | `app/account/`, `components/AccountPanel.tsx` |
| `/admin`, behind the sign-in, for admins | `app/admin/` |
| "Your session expires in 5 minutes", shown by a timer five minutes before the ten-minute session ends | `components/SessionNotice.tsx` |
| The order list: three orders from `GET /api/orders` when the page opens, "Load more" for the next three, its own loading, empty ("No orders yet.") and error ("Could not load your orders.", "Try again") states. An order's name stays on one line, so a long name runs out of its card | `components/OrdersList.tsx`, `components/OrderCard.tsx` |
| The form "New order" and its "Save order" button. The click handler, `handleSave` in another file, calls `saveOrder` (`POST /api/orders`) and sets `saving`, which disables the button ("Saving…") | `components/NewOrderForm.tsx`, `lib/use-save-order.ts`, `lib/api.ts` |
| The API: `GET /api/me`, `GET` and `POST /api/orders` (orders kept in memory, six at the start), `GET /api/stream` | `app/api/`, `lib/orders.ts`, described in `openapi.yaml` |
| A call with no contract, `GET /api/recommendations` ("Recommended for you"), and two answers recorded from it | `app/api/recommendations/`, `recordings/recommendations.json` |
| A live stream, server-sent events with a value each second ("Visitors now: n"), and its own reconnect state ("Reconnecting…") | `app/api/stream/`, `components/LiveVisitors.tsx` |
| Text from the content system on `/about` ("From our journal"), read on the server | `components/Journal.tsx`, `lib/content.ts` |
| One element whose text is the time, written by the server and again by the browser ("Page time: …" on `/about`) | `components/RenderedAt.tsx` |
| "Log an error", which logs `Could not load the price list` to the console from a known file and line | `components/LogErrorButton.tsx` |
| One line in the server's log for each request (`[server] GET /about`) | `proxy.ts` |
