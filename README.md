# Sample Shop (React, Vite, Tailwind)

One of the sample apps the Studio's checks run against (`build/test-environment.md`). It is written the way a small customer project would be: React 19, Vite, Tailwind 4 utility classes, React Router, npm. The content is the same as the other sample apps (`../shared-content.md`).

## Commands

    npm install
    npm run dev          # http://localhost:4101
    npm run build        # type check, then build to dist/
    npm test             # unit tests (Vitest), then Playwright tests (starts the dev server itself)
    npm run test:unit    # unit tests only
    npm run test:e2e     # Playwright tests only

Playwright needs a Chromium: `npx playwright install chromium`, or point `PLAYWRIGHT_CHROMIUM_PATH` at one already installed.

## What is where

| What the checks need | Where |
|---|---|
| Four product cards from one element and a list of data | `src/components/ProductCard.tsx` (passes `className` through), `src/data/products.ts`, used in `src/pages/Home.tsx` |
| The project's own elements | `Button` (takes no `className`), `Navbar`, `Badge` (not used in the card), `Icon`, `Footer` in `src/components/` |
| "More" opens the detail on the same page; "View details" goes to `/products/<slug>` | `ProductCard.tsx`, `src/pages/ProductDetail.tsx` |
| The form, "Welcome back", "Total: **12** items", the search field | `src/components/SignUpForm.tsx`, `src/pages/Home.tsx` |
| `/about`, linked from the main navigation | `src/pages/About.tsx`, `src/components/Navbar.tsx` |
| A dialog from an installed package, with its close button | `src/components/ShippingDialog.tsx` (Headless UI) |
| An element added by the page's script after load | `Home.tsx` ("Added by script after load") |
| Theme values: Tailwind `@theme`, the spacing scale, two keyframe animations | `src/index.css`. The breakpoints are Tailwind's defaults. No container query and no `clamp()` anywhere |
| A colour written outside the theme | `Badge.tsx` (`bg-[#f97316]`) |
| A dark-mode value | `src/App.tsx` (`dark:bg-night`) |
| Breakpoints `md` and `lg` | "Contact sales" shows from 1024 px (`lg`); "Careers" is hidden below 768 px (`md`) |
| The toast (CSS transition) and the `pulse-dot` keyframe animation | `src/components/Toast.tsx`, "Store open" in `Home.tsx` |
| A scroll-driven CSS animation | "Made by hand" in `Home.tsx`, `.reveal-on-scroll` in `index.css` |
| The animation page: 1 s keyframe animation, transition, 3 s timer, "5 minutes ago", canvas drawn on each frame, video, a timer in a worker | `/animations`, `src/pages/Animations.tsx`, `src/workers/ticker.ts`, `public/media/clip.webm` |
| Moved by script: a library animation (Motion), a carousel, a Lottie file | `Animations.tsx`, `src/components/Carousel.tsx`, `src/components/LottiePlayer.tsx`, `public/animations/bouncing-dot.json` |
| A sign-in token in page storage | `src/session.ts` (`authToken`), written when the form is sent |
| "Throw an error" (throws `Boom`) and "Reject a promise" | `Home.tsx` |
| A call to another host | `src/pageViews.ts`, called from `Home.tsx` (`https://example.com/collect`) |
| A standards file | `AGENTS.md` |
| The footer as a locked region | `CODEOWNERS` |
| Icons in one folder, used through `Icon`; two byte-identical icons; an unused image | `src/icons/` (`star.svg` and `star-filled.svg` are the same bytes), `public/images/old-hero.svg` is used nowhere |
| Unit tests and Playwright tests; a recorded scenario of four steps | `tests/unit/`, `e2e/`, `e2e/scenario-sign-up.spec.ts` |

## Flaws kept on purpose

The Studio's checks must find these, so they stay. `e2e/pages.spec.ts` fails if one is fixed by mistake.

- The "Free shipping" strip is 420 px wide, so the home page overflows at 375 px.
- "Add to favourites" is a 24 by 24 px button.
- "Prices include tax" is pale grey (`text-faint`, `#c8ccd2`) on white and fails contrast.
- The share button in the navigation has no accessible name.
- Card titles do not wrap (`whitespace-nowrap`), so a longer title overflows on a phone.
