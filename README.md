# Tài Trần — Personal Portfolio

Personal portfolio site for **Tài Trần (Trần Thanh Tài)** — AI-native Software
Engineer & Product Builder, brand **Lập Trình Thiên Đạo**.

Live: https://laptrinhthiendao.vercel.app/

## What it is

A bilingual (EN/VI) single-page portfolio: profile, flagship case studies
(NovelOS, enterprise SaaS audit platform, hospital command center), a public
project archive, career highlights, and capability groups. All content lives in
one data file so the page can be updated without touching components.

## Stack

- Vite 5 + React 18 + TypeScript
- Tailwind CSS 3 + shadcn/ui (Radix UI)
- React Router 6, TanStack Query 5, Framer Motion, Three.js, Recharts
- Zod, Vitest + Testing Library
- SSR + prerendering (`scripts/prerender.mjs`) and a crawlability check
  (`scripts/verify-crawlability.mjs`) as part of the build

## Scripts

| Command                    | What it does                                            |
| -------------------------- | ------------------------------------------------------- |
| `npm run dev`              | Start the dev server                                    |
| `npm run build`            | Client build + SSR build + prerender + crawlability check |
| `npm run build:client`     | Client bundle only (`vite build`)                       |
| `npm run build:server`     | SSR bundle only                                         |
| `npm run prerender`        | Prerender pages to static HTML                          |
| `npm run preview`          | Preview the production build locally                    |
| `npm run lint`             | ESLint                                                  |
| `npm run test`             | Vitest (run once) / `test:watch` for watch mode         |

Requires Node 22+ and npm.

## Updating content

Edit **`src/data/portfolio.ts`** — the single source of truth for the site:

- `candidateProfile` — name, role, summary, contact, primary stack
- `flagshipCaseStudies` — the 3 detailed case studies on the page
- `publicProjectArchive` — the project grid (add new entries here, newest first)
- `careerHighlights` — work history timeline
- `capabilityGroups` — skill groups

Project images go in `src/assets/projects/` and are imported at the top of
`portfolio.ts`. Text is bilingual: every user-facing string is a
`{ en, vi }` pair rendered through `LanguageContext`.

## Structure

```
src/
  data/portfolio.ts        # all portfolio content (EN/VI)
  pages/Index.tsx          # main page
  components/portfolio/    # page sections
  components/ui/           # shadcn/ui primitives
  contexts/                # language + theme
  assets/projects/         # project images
scripts/
  prerender.mjs            # static prerendering
  verify-crawlability.mjs  # SEO/crawlability check
```

## Contact

- Email: thanhtai.itwork@gmail.com
- LinkedIn: https://www.linkedin.com/in/tran-thanh-tai-539250129/
