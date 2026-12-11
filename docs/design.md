# Portfolio design spec

> Source of truth for sections, architecture and tasks. If something here looks wrong
> or conflicts with the installed Astro version, tell Edwar instead of changing it.

## 1. Goal
Get the first freelance clients: local small businesses (Spanish) and remote clients (English).
A visitor must understand in 5 seconds what I do and for whom, and contact me in one click.

## 2. Sections (single page, anchor navigation)
| # | Section (id) | Content | Goal with the client |
|---|---|---|---|
| 1 | Header | Name, anchor links, ES/EN language picker | Navigate fast, switch language |
| 2 | Hero (`#hero`) | Who I am + what I build + for whom. Primary CTA: WhatsApp. Secondary CTA: "See projects" | Understand the offer in 5 seconds |
| 3 | Services (`#services`) | 2 cards: "Websites & landing pages" and "Custom web systems". Each: problem it solves, what is included, ideal for. **No prices.** No AI/chatbot service yet | Client recognizes their need |
| 4 | Process (`#process`) | 4 steps: conversation -> written proposal and scope -> progress updates twice a week -> delivery with link, short instructions and access. Payment: 50% upfront, 50% on delivery | Build trust (no testimonials yet) |
| 5 | Projects (`#projects`) | Cards written as problem -> solution -> my role, stack as tags, links (repo/demo/video) | Show real work |
| 6 | About (`#about`) | Photo, short bio (7th-semester Systems Engineering student, Popayán, remote work, teamwork with Scrum), skills as grouped tags | Put a face and a reason to trust |
| 7 | Contact (`#contact`) | WhatsApp, email, GitHub, LinkedIn (optional) | Convert |
| 8 | Footer | Copyright, links, language | - |
| - | 404 page | Bilingual message + link home | No dead ends |

Hero draft (ES): "Hola, soy Edwar Trujillo. Creo páginas web y sistemas a la medida para negocios
que quieren vender más y organizarse mejor." Subtitle: Systems Engineering student in Popayán, remote work.

Project order: Cattle Management System, IoT cold-room monitoring, Facial emotion detection,
Data science project. Future: demo landing pages (clearly labeled as demo) go first.

## 3. Contact and security
- v1 has **no contact form** (static hosting, no backend; a form would need a third-party service,
  anti-spam and a privacy notice under Colombian Law 1581 of 2012).
- WhatsApp link: `https://wa.me/<number>?text=<encodeURIComponent(message)>`, message comes from `ui.ts` per language.
- Email: dedicated professional address (not the personal one), `mailto:` link.
- Contact data lives in `src/data/site.ts`. It is public on purpose, so it does NOT go in `.env`
  (a static site inlines everything used at build time).
- No third-party scripts, no external fonts, no analytics in v1.
- External links: `target="_blank" rel="noopener noreferrer"`.
- Never publish: age, home address, ID number, personal email.
- Screenshots must not show real data or credentials. Strip EXIF metadata (e.g. GPS) from the photo before committing.

## 4. Folder structure
```
src/
  components/
    sections/   Header, Hero, Services, Process, Projects, About, Contact, Footer (.astro)
    ui/         LanguagePicker, ProjectCard, Button (.astro)
    HomePage.astro          # receives `lang` and renders all sections
  content/projects/{es,en}/ # one .md per project, same file name in both languages
  assets/                   # profile photo + projects/ screenshots (optimized by Astro)
  data/site.ts              # name, WhatsApp, email, social links
  i18n/ui.ts, utils.ts
  layouts/BaseLayout.astro  # <html lang>, meta, hreflang, Open Graph
  pages/index.astro, en/index.astro, 404.astro, robots.txt.ts
  styles/global.css
  content.config.ts
public/                     # favicon.svg/.ico, apple-touch-icon.png, og-{es,en}.png (copied as-is)
scripts/                    # generate-icons.mjs, generate-og-images.mjs (run manually with node)
docs/design.md
```

## 5. i18n
- `ui.ts`: `ui = { es: {...}, en: {...} }`, keys namespaced by section (`hero.title`, `services.web.desc`).
  `en` must be typed to have exactly the same keys as `es`, so the build fails if a translation is missing.
- `utils.ts`: `getLangFromUrl(url)`, `useTranslations(lang)`. Use `astro:i18n` helpers (e.g. `getRelativeLocaleUrl`) for links.
- Pages are thin: they only render `<HomePage lang="es" />` / `<HomePage lang="en" />`.
- No automatic redirect by browser language. `hreflang` alternates for es, en and x-default (es).
- Each section task adds its own keys in BOTH languages in the same commit.

## 6. Content collection: projects
- Path: `src/content/projects/{es,en}/<slug>.md`; language comes from the folder.
- Schema (validated with Zod): `title`, `summary` (1-2 lines for the card), `contribution` (1-2 lines: what I
  personally did), `role`, `stack` (string[]), `cover` (image), `coverAlt` (required), `repoUrl?`, `demoUrl?`,
  `videoUrl?`, `team` (boolean), `order` (number), `coverPosition?` ('left top' | 'center top';
  default 'left top', used when the important part of the cover is not on the left).
- Images in `src/assets/projects/` using the schema `image()` helper (Astro outputs optimized formats).
- Check the current Astro docs for the content config API of the installed version before writing it.

## 7. Styling and quality
- Plain CSS: variables in `global.css` (colors, spacing, typography) + scoped styles per component.
- Mobile-first, system font stack, zero client-side JavaScript (mobile menu with CSS or `<details>`).
- Semantic HTML, WCAG AA contrast, visible focus, alt texts. Target: good Lighthouse scores.

## 8. Tasks (one commit each)
| # | Task | Commit |
|---|---|---|
| T0 | `.gitattributes` (done: 8e612bf) | `chore: add .gitattributes to normalize line endings` |
| T1 | `docs/design.md` + reference in `CLAUDE.md` | `docs: add portfolio design spec` |
| T2 | `ui.ts` + `utils.ts` (nav and meta keys only) | `feat(i18n): add translation dictionary and helpers` |
| T3 | `global.css` variables and reset | `style: add global CSS variables and reset` |
| T4 | `BaseLayout` + `site.ts` | `feat(layout): add base layout with SEO meta` |
| T5 | `HomePage` + both pages + `Header` + `LanguagePicker` | `feat: add header with navigation and language picker` |
| T6 | Hero | `feat: add hero section` |
| T7 | Services | `feat: add services section` |
| T8 | Process | `feat: add process section` |
| T9 | Collection schema + Cattle Management (es/en) | `feat(content): add projects collection and first project` |
| T10 | Projects section + `ProjectCard` | `feat: add projects section` |
| T11 | Other 3 projects | `feat(content): add IoT, emotion detection and data science projects` |
| T12 | About (photo + skills) | `feat: add about section` |
| T13 | Contact + `Button` + WhatsApp CTA in Hero | `feat: add contact section with WhatsApp and email` |
| T14 | Footer + 404 | `feat: add footer and bilingual 404 page` |
| T15 | Favicon, Open Graph image, sitemap (justify `@astrojs/sitemap` first) | `feat(seo): add favicon, Open Graph image and sitemap` |
| T16 | Lighthouse and accessibility review | `fix(a11y): ...` |
| T17 | README | `docs: add README` |
| T18 | GitHub Actions deploy workflow (repo already created and pushed) | `ci: add GitHub Pages deploy workflow` |

## 9. Content Edwar must provide
- Before T9: screenshots per project, which repos are public, demo/video links, team permission to show the Cattle Management System.
- Before T12: profile photo (EXIF removed).
- Before T13: WhatsApp Business number, professional email, LinkedIn (if any).
