# Plan: portfolio-poc

## Structure
- `index.html`, `src/main.ts` (bootstrap), `src/content.ts` (fetch + validate JSON, skip invalid entries), `src/i18n.ts` (language state, UI strings, EN fallback), `src/router.ts` (hash tabs), `src/views/` (gallery, artist, contact), `src/lightbox.ts` (GSAP Flip), `src/motion.ts` (cursor, tilt, ScrollTrigger reveals; disabled under reduced motion or no hover), `src/styles.css` (design tokens: dark blue, gold).
- `public/content/` with JSON files and placeholder images.

## Tests
- Vitest (jsdom): content validation and skipping, i18n fallback, router.
- Playwright: tabs + hash (A1), language switch + persistence (A2), adding an entry at runtime via a test fixture (A3, A4), lightbox open/close/keys (A5), pointer/scroll effects present (A6), reduced motion (A7), axe contrast check (A8), broken/missing JSON shows no error (failure case).

## Checks
Replace template mode in the Makefile: `setup` = `npm ci` + Playwright browsers, `format-check` = Prettier, `lint` = ESLint + `tsc --noEmit`, `test` = Vitest + Playwright. Keep `template-check` and `feature-check`.
