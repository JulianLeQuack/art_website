# Mira Voss portfolio

A bilingual painter portfolio with fictional sample content. For development outside Docker, use Node.js 22.13+ (22 LTS) or Node.js 24, Python 3 and Make. Run `make setup`, then `npm run dev`. Run `make check` for template checks, formatting, lint, types, unit tests, Playwright (Chromium, Firefox, WebKit and Pixel 7) and the production build. Serve `dist/` over HTTP.

## Run locally with Docker

With Docker Desktop or Docker Engine and the Compose plugin, run
`docker compose up --build` from the repository root. Open
[http://localhost:8080](http://localhost:8080). No local Node.js installation is needed.
Use `docker compose ps` to check health and `docker compose down` to stop.
For another port, run `PORT=3000 docker compose up` and open http://localhost:3000.

To add an artwork, copy its image into `public/content/images/`, add an entry
to `public/content/artworks.json` as shown below, then reload the browser.
The container reads this folder through a read-only mount. Edit files on the host.
If the folder is missing, the gallery starts empty.

## How to add an artwork

1. Copy a WebP, JPEG, PNG or AVIF into `public/content/images/` (on a deployed site use `content/images/`).
2. Duplicate an object in `public/content/artworks.json` and update its unique `id`, `image` filename, numeric `year`, `size`, and the English and German values of `title`, `technique` and `description`. For example

```json
{
  "id": "evening",
  "image": "evening.webp",
  "year": 2026,
  "size": "72 × 80 cm",
  "title": { "en": "Evening", "de": "Abend" },
  "technique": { "en": "Oil on canvas", "de": "Öl auf Leinwand" },
  "description": { "en": "Dusk at sea.", "de": "Dämmerung am Meer." }
}
```

3. Reload. The running site reads the served files on each visit. For an existing build, edit its `content/` folder directly. Source changes must reach the host before visitors see them.

Update the biography in `artist.json` and the contact text and email address in `contact.json` in the same folder. English is the fallback language. Check the browser console for invalid entries or missing files.

# sdd-template

Plan and review in Claude. Build and fix in Codex. GitHub stores the approved spec, code, tests and review. You decide when to hand off and merge.

## Start a project

1. Choose **Use this template** and create a repository under your personal account. Enable Issues and Actions.
2. Grant Claude and Codex access to the new repository through their own GitHub connections. Leave automatic AI reviews off to control usage.
3. After the first CI run, require pull requests and add the GitHub Actions job `check` to the required status checks for `main` where your plan allows.

No local setup, Codespace, API key or AI subscription secret is needed. Actions uses GitHub's built-in token for CI and project status. No workflow sends code to an AI service.

**[Start your first feature from a phone](START_HERE.md)**
