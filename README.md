# Edwar Trujillo — Portfolio

**Live site:** https://edwartrujillo.github.io ([English](https://edwartrujillo.github.io/en/))

Bilingual (Spanish / English) portfolio for my freelance web development work:
websites and landing pages for small businesses, and custom web systems.

## Features

- Spanish at `/` (default) and English at `/en/`, linked with `hreflang` alternates.
- Fully static, zero client-side JavaScript.
- Accessible: semantic HTML, WCAG AA contrast, visible focus, skip link, alt texts.
- Lighthouse 100 in Performance, Accessibility, Best Practices and SEO
  (mobile, local production build, December 2026).
- SEO: per-language Open Graph images, sitemap and `robots.txt`.

## Tech stack

| Tool | Why |
|---|---|
| [Astro](https://astro.build) 7 | Outputs static HTML; built-in i18n routing and image optimization |
| TypeScript | Translations are typed: the build fails if a language misses a key |
| Plain CSS | Custom properties + component-scoped styles; no framework needed |
| `@astrojs/sitemap` | Generates the sitemap with language alternates |
| `sharp` (dev only) | Renders the icons and Open Graph images in `scripts/` |

## Getting started

Requires Node.js `>=22.23.4` (see `engines` in `package.json`).

| Command | Action |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server at `localhost:4321` |
| `npm run build` | Type-check (`astro check`), then build the site to `./dist/` |
| `npm run preview` | Serve `./dist/` locally to test the production build |

## Project structure

```text
src/
  components/   page sections and UI components
  content/      projects, one Markdown file per language
  i18n/         translations (ui.ts) and helpers
  data/site.ts  contact data and social links
public/         favicon, icons and Open Graph images (served as-is)
scripts/        asset generators (run manually, see below)
```

Full structure, i18n rules and design decisions: [`docs/design.md`](docs/design.md).

## Editing content

| What | Where |
|---|---|
| Any visible text | `src/i18n/ui.ts`, always in both `es` and `en` |
| Projects | `src/content/projects/es/` and `src/content/projects/en/` (same file name) |
| WhatsApp, email, links | `src/data/site.ts` |

## Asset scripts

The build does not generate these images: run the scripts from the project
root and commit the files they write to `public/`. Output is deterministic,
so rerunning without changes produces no diff.

### `node scripts/generate-icons.mjs`

Writes `apple-touch-icon.png` (180×180) and `favicon.ico` (32×32) from `public/favicon.svg`.

Rerun when `public/favicon.svg` changes.

### `node scripts/generate-og-images.mjs`

Writes one 1200×630 Open Graph image per language: `og-es.png`, `og-en.png`.

Rerun when:
- `meta.title` changes in `src/i18n/ui.ts` (it must keep the `Name | Role` format),
- `site` changes in `astro.config.mjs` (e.g. a custom domain),
- `public/favicon.svg` changes,
- a language is added to `ui.ts`.

## Deployment

Every push to `main` deploys the site to GitHub Pages through
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which uses
the official [`withastro/action`](https://github.com/withastro/action).

1. **Build:** installs dependencies with `npm ci` (Node 24) and runs
   `npm run build`. If `astro check` fails, nothing is deployed.
2. **Deploy:** publishes `dist/` with `actions/deploy-pages`.

To redeploy without a new commit, run the workflow manually from the
**Actions** tab (*Run workflow*). In the repository settings, Pages must
use **GitHub Actions** as its source.

## License

All rights reserved. The source is public for reference only; the code and
content (texts, photo, screenshots) may not be reused without permission.
