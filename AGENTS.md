# How we work on Sample Shop

Read this before changing the code.

- **Styling:** Tailwind utility classes only, using the values in the `@theme` block of `src/index.css`. Add a new colour or size to the theme before using it. No inline `style` attributes, except for a value a script changes while the page runs (as in `Carousel.tsx`).
- **Elements:** reusable elements live in `src/components/`, one per file, named in PascalCase. Use `Button` for every button; it has no `className` on purpose, so add a variant instead.
- **Icons:** SVG files in `src/icons/`, shown with `Icon`. Do not paste SVG markup into elements.
- **Text:** plain English, sentence case, no exclamation marks.
- **Footer:** owned by the brand team (see `CODEOWNERS`). Ask them before changing it.
- **Tests:** `npm test` and `npm run test:e2e` pass before a pull request. The flaws listed in the README are there on purpose; do not fix them.
