# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Start Next.js dev server at http://localhost:3000
- `npm run build` — Production build (Next.js 16, React 19)
- `npm run start` — Run the built app
- `npm run lint` — ESLint with `next/core-web-vitals` + `next/typescript`

Note: `npm run build` does not run ESLint — run `npm run lint` separately.

TypeScript path alias: `@/*` → `./src/*`.

## Architecture

Single-page bilingual (ES/EN) portfolio built on the Next.js App Router. `src/app/layout.tsx` is a server component that exports the default `metadata` and loads the `Barlow_Condensed` font (`--font-hermes`); everything below it is client-side, and `useDocumentLanguage` live-updates `<html lang>`, `<title>` and the meta description when the language changes.

### Page composition

`src/app/page.tsx` is the whole page, a client component in two parts inside `.layout`:

- **Blue panel** (`<header class="hero">`): logo, availability, ES/EN toggle, the giant name (ÁLVARO / outlined LANGA), the `$ whoami` role pill, a short bio and the CV / email / GitHub / X buttons. `MythCycle` (in `src/components/ui.tsx`) crossfades three engravings (Icarus, Daedalus, Apollo) every 6.5 s with a caption at the bottom.
- **Paper side** (`<main class="paper">`): projects first (`ProjectCard`, screenshots and stacks in `projectMedia` in `ui.tsx`), then work and education (`RowList`), and the contact footer: Athena printed in blue across the whole width (`athena-ink.webp`) with "¿Hablamos?" in her sky.

Layout by width: phone/tablet stack the panel above the paper; from 1024 px the panel is pinned on the left (`position: sticky`, only when the viewport is at least 680 px tall, otherwise it scrolls); from 1800 px the projects sit in three columns. The contact footer switches layout with a container query on its own width.

### Intro and motion

`page.tsx` shows `Loader` (000→100 counter over the Creation of Adam hands, then the blue curtain lifts; Web Animations API, no animation library) and keeps the site `inert` until it finishes. The page's own CSS entrance (name rising, projects fading in) is paused under `.intro-wait` and starts when the curtain lifts. There is no smooth-scroll or GSAP anymore.

The earlier designs from the A/B vote on X are archived, not served: `/a` and `/b` redirect to `/`. A (blue sections with Lenis + GSAP ScrollTrigger) is the git tag `portfolio-a`; B (minimal) is the private repo `Laanga/laanga-minimal`, whose Vercel project is paused.

### Internationalization

`src/i18n/` is a small custom i18n layer — no library. `translations.ts` exports two flat objects `es` and `en` and a `Language` type. `LanguageContext`:

- On mount, first reads a saved choice from `localStorage` (`preferred-language`). If none exists, walks `navigator.languages` (full preference list) and returns the first match; anything that isn't `es` or `en` falls back to `en`.
- Renders an SSR-safe placeholder (Spanish) until `isClient` is true to avoid hydration flashes. The `LoadingScreen` overlay (~2.5s) covers the page while the correct language is applied on the client.
- Exposes `{ language, t, setLanguage }`. `setLanguage('es' | 'en')` persists to `localStorage`, so a manual override sticks across visits.

Components consume copy via `const { t, language, setLanguage } = useLanguage();` and index into typed objects (e.g. `t.projects.projectsList[0].title`). When adding strings, update both `es` and `en` in `translations.ts` to keep the shape symmetric — the codebase indexes arrays by position (see `ProjectsSection.tsx` reading `t.projects.projectsList[2]` etc.), so positional ordering between languages is load-bearing.

All user-facing text must come from `translations.ts` — never hardcode Spanish/English strings inside components, or the page will mix languages when the active locale doesn't match the hardcoded one. The manual ES/EN toggle in `Navigation.tsx` (desktop nav + mobile menu) calls `setLanguage`.

### Styling

- Tailwind v4 via `@tailwindcss/postcss` (no `tailwind.config`); most styling is hand-written CSS in `src/app/globals.css`, grouped by area (layout, blue panel, engravings, paper, contact, intro).
- Visual direction: electric blue (`--color-blue: #0000f2`) with white type on the panel; the paper side is `--color-paper` (`#f2f5ff`) with blue type. Display type is Barlow Condensed (`next/font`, `--font-hermes`, used through `--font-display`), labels are mono.
- Fluid sizing: the root font size grows from 16 px (up to ~1440 px wide) to 21 px on 4K and ultrawide screens, so size things in `rem`, not `px`.
- `prefers-reduced-motion: reduce` is globally honored (no intro, no engraving rotation, animations clamped to 0.01ms).

### Illustrations

Greek-mythology art (public-domain engravings and sculptures) dithered to white pixels on transparent PNGs in `public/images/myth/`, shown with blue scanlines. They are generated by `scripts/illustrations/treat.py` from `scripts/illustrations/jobs.json`; sources and licences are listed in `docs/illustrations.md`. `athena-ink.webp` is the Athena engraving turned into blue ink on transparent (its white lines become the alpha) so it prints straight onto the paper. Logo is a hand-written SVG (`public/logo-al.svg`) used as a CSS mask; the favicon is the illustrated avatar (`public/avatar-icon.png`).

### SEO, AI discoverability and security

Production domain is `https://www.laanga.xyz` (apex redirects to `www`); it lives in `src/lib/site.ts` with the other canonical site data. `layout.tsx` builds `metadata` (canonical, Open Graph, Twitter) and a JSON-LD `@graph` (Person + ProfilePage + WebSite) from it. `src/app/robots.ts`, `sitemap.ts` and `opengraph-image.tsx` are Next metadata routes; `public/llms.txt` is a plain-text summary for AI assistants — keep it in sync with `translations.ts`. `public/790d058e1beae2a9355862dd9f6a6d47.txt` is the IndexNow key (Bing, Yandex…) — don't delete it; after a content change, ping `https://api.indexnow.org/indexnow?url=https://www.laanga.xyz/&key=<that key>`. Projects live under `/proyectos/<name>` through rewrites in `next.config.ts`, each deployed on its own: `/proyectos/dakar/` → Historia del Dakar (static site on `historiadeldakar.pages.dev`, private repo `Laanga/dakar-historia`; `src/proxy.ts` adds the trailing slash its relative asset paths need) and `/proyectos/deltazero` → DeltaZero (`delta-zero.vercel.app`, Next.js with `basePath: "/proyectos/deltazero"`). The security headers skip those paths; `/proyectos` redirects to `/#projects`. Security headers (static CSP without nonces, nosniff, frame-ancestors, etc.) are set for every route in `next.config.ts`; if you add a third-party script, image or API host, add it to the CSP there.

### Assets

`/CV-Alvaro-Langa.pdf` and `/CV-Alvaro-Langa-EN.pdf` (public CVs without phone number, served with `X-Robots-Tag: noindex`; the download buttons pick one via `t.profile.cvPath`). They are built from LaTeX sources outside this repo (`~/CV`, `~/CV/build.sh`) — don't hand-edit the PDFs, project images under `/public/images/` (`dakar.jpg`, `kata.png`, `icon.png`). Project URLs and image paths are hard-coded inside `ProjectsSection.tsx` rather than in translations.

## Reference docs in the repo

- `docs/portfolio-handoff.md` — canonical content source (profile, bio, project descriptions, stack); update this in sync with `translations.ts`.
- `docs/performance-audit.md` — performance notes.
- `docs/illustrations.md` — illustration sources, licences and how to regenerate them.
- `DESIGN.md` — earlier design-system notes (predates the blue Hermes-style redesign).

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
