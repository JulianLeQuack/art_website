# Spec: portfolio-poc

**Size:** M · **Issue:** see linked GitHub issue · **Status:** awaiting owner approval (`/approve-spec`)

## Goal
A bilingual (DE/EN) portfolio website for a painter with expressive cursor and scroll animations. Artworks, artist bio and contact details live in data files that are loaded at runtime, so content changes need no code change and no local build.

## Assumptions
- Stack: Vite + TypeScript (vanilla, no UI framework) + GSAP with ScrollTrigger and Flip. GSAP including all plugins is free for commercial use since 2025.
- Content lives in `public/content/` (`artworks.json`, `artist.json`, `contact.json`, `images/`). Vite copies `public/` unchanged into the build, and the page reads it with `fetch()` on every visit.
- Hosting: any static host, e.g. GitHub Pages. On a static host, content files in the deployed `content/` folder can be edited directly. With GitHub Pages via Actions, a commit to `public/content/` redeploys automatically; nobody runs a build by hand.
- Placeholder artist and 6–8 invented artworks with generated placeholder images.
- Design: dark blue primary, gold accent.

## Acceptance criteria
- **A1** Tabs "Gallery", "Artist" and "Contact" switch the view; each view has its own URL hash so reload and back button work.
- **A2** An EN/DE switch top right changes every UI text and content text. The choice survives a reload. The initial language follows the browser language, falling back to EN.
- **A3** The gallery renders from `artworks.json`. Adding an image file plus one JSON entry makes it appear after a reload, with no code change and no build.
- **A4** Artist and Contact texts come from `artist.json` and `contact.json`, each text field with `de` and `en`.
- **A5** Clicking an artwork opens it enlarged (lightbox) with title, year, technique, size and description in the current language. Close via button, Escape or click on the backdrop; arrow keys move to the previous/next work.
- **A6** Animations: a custom cursor/glow that follows the pointer, artworks that react to the pointer (e.g. tilt/parallax), and scroll-triggered reveal of gallery items and sections. The lightbox opening animates from the clicked thumbnail.
- **A7** With `prefers-reduced-motion: reduce` and on touch devices without hover, pointer effects are off and transitions are reduced to simple fades. All functions stay usable by keyboard.
- **A8** Primary colour dark blue, accent gold; body text contrast meets WCAG 2.2 AA.
- **A9** `make check` runs format, lint/types, unit tests and end-to-end tests; every criterion maps to at least one test.

## Failure case
A missing or invalid JSON file, or an invalid single entry, never shows an error to visitors. Invalid artwork entries are skipped, a broken file leaves its section in a neutral empty state, and the problem is logged with `console.warn` for the maintainer. A missing translation falls back to EN; a missing image shows a neutral placeholder with the title.

## Out of scope
CMS or admin login, shop, contact form that sends mail, separate detail pages per artwork, analytics, deployment setup.

## How to add an artwork (for the README)
1. Copy the image to `public/content/images/` (deployed: `content/images/`).
2. Add an entry to `artworks.json` with `id`, `image`, `year`, `technique`, `size` and `title`/`description` in `de` and `en`.
3. Reload the page.
