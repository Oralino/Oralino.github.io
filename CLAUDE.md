# CLAUDE.md

This file guides coding sessions when working in this repository.

## Project overview

A personal portfolio website showcasing the GitHub projects of **Oralino** (https://github.com/Oralino),
a current student at **McMaster University**. The site covers both personal projects and coursework in
two modes: an interactive 2D pixel map at `/` and an archival projects showcase at `/projects`, with
dedicated detail pages at `/projects/:slug` (descriptions, features, tech stack, screenshots, and links
to public repos and releases/downloads).

**Status:** Live at https://oralino.github.io. Every project has an overview, features and images
(except TNL API Scrapper). Current work is tracked in `brain/work/TASKS.md`.

## Source-of-truth documents

Only `CLAUDE.md` and `README.md` live in the root; the other project docs live in `brain/`, one folder
per question (`design/`, `product/`, `work/`).

| File | Owns | Maintained by |
|---|---|---|
| `CLAUDE.md` | How the site is built: stack, architecture, workflow, rules | main session |
| `README.md` | Developer setup: run, build, deploy | main session |
| `brain/design/DESIGN.md` | How it looks: palettes, typography, two-mode layout, components, motion | main session / design-advisor |
| `brain/product/CONTENT.md` | What it says: bio, project list, descriptions, links, media | main session + owner input |
| `brain/work/TASKS.md` | Current, next and completed work | main session |
| `brain/work/HANDOFF.md` | Session handoff notes (git-ignored, never committed) | main session |

Don't duplicate information across these files; link to the owning file instead.

## Tech stack

- **React 19 + Vite 8 + TypeScript 6** (strict: `erasableSyntaxOnly`, `noUnusedLocals`, `verbatimModuleSyntax`)
- **Tailwind CSS v4** via `@tailwindcss/vite`; design tokens go in `:root` / `[data-theme]` and `@theme` in `src/index.css` (no `tailwind.config.js` in v4)
- **React Router v8** in data mode (`createBrowserRouter` + `RouterProvider` from `react-router/dom`)
- **Fonts** (self-hosted via Fontsource): `@fontsource-variable/libre-franklin` (`--sans`), `@fontsource/courier-prime` (`--mono`), `@fontsource/silkscreen` (`--pixel`)
- **Themes**: Dark (default) and Paper (`data-theme="dark" | "paper"` on `<html>`, persisted in `localStorage`, applied before first paint by the inline script in `index.html`); Map `/` always renders in the Paper ruins palette and hides the theme switch
- **oxlint** for linting (the Vite template default), **Prettier** + `prettier-plugin-tailwindcss` for formatting and Tailwind class ordering. Style: no semicolons, single quotes
- Hosting: **GitHub Pages** user site at https://oralino.github.io via GitHub Actions

## Commands

```bash
npm install          # install dependencies
npm run dev          # dev server at http://localhost:5173
npm run build        # type check + production build into dist/ (also writes dist/404.html)
npm run preview      # serve the production build at http://localhost:4173
npm run lint         # oxlint
npm run typecheck    # tsc -b
npm run format       # prettier --write . (format:check to verify only)
```

Run `npm run format` before committing. Markdown files are excluded from Prettier on purpose.

## Routes and architecture conventions

Routes (`src/App.tsx`, wrapped by `RootLayout`):
- `/` — `MapPage` (interactive 2D pixel ruins overworld + 4 building interiors)
- `/projects` — `ProjectsPage` (archival dossier + stacked book card-deck)
- `/projects/:slug` — `ProjectPage` (project detail view)
- `*` — `NotFoundPage` (404 dossier page)

Folder layout. **Create a folder only when its first real file exists**; don't add empty folders or
placeholder components.

```text
src/
├── main.tsx                     # entry: imports Fontsource fonts + index.css, mounts <App />
├── App.tsx                      # router definition only
├── index.css                    # Tailwind import, Dark/Paper variables, @theme tokens, iris/vignette/controls
├── pages/                       # one component per route (MapPage, ProjectsPage, ProjectPage, NotFoundPage)
├── map/                         # pure Canvas 2D map engine (types, palette, font3x5, sprite, thumbnails, overworld, interiors)
├── components/
│   ├── layout/                  # RootLayout, ModeControls, TransitionContext
│   ├── map/                     # MapView, MapDialog, map.css
│   ├── projects/                # ProjectsHeader, HeroCard, TechMarquee, ProjectDeck, FolioRail, ProjectsFinale, projects.css
│   └── ui/                      # small reusable primitives (ButtonLink, CourseBadge, Icon, SpecList, TechList)
├── data/                        # typed content (projects.ts, site.ts), mirroring brain/product/CONTENT.md
├── types/                       # shared TypeScript types (project.ts)
├── assets/
│   ├── owner/portrait.webp      # owner portrait used under the handle Oralino
│   └── projects/<slug>/         # project images, imported so Vite hashes/optimizes them
├── hooks/                       # custom hooks (useTheme, useDocumentTitle)
└── lib/                         # small pure helpers (projects.ts)
public/                          # files served as-is (favicon)
private/                         # git-ignored, never served: owner's resume and mockups, kept for reference only
```

- Keep project content as **data**, not hard-coded JSX. `src/data/projects.ts` is typed by
  `src/types/project.ts`; add fields (`overview`, `features`, `images`, `releaseUrl`, `area`, etc.) to
  the type only when real content for them exists. Adding a project should only require a data entry and
  its images.
- Relative imports include the extension (`./pages/MapPage.tsx`), matching the Vite template.
- One component per file, default-exported, named after the file.
- Styling with Tailwind utilities and CSS custom properties from `src/index.css`; avoid ad-hoc hex values
  when a token exists. Extract a component rather than repeating long class lists.
- Never use middle-dot separators anywhere in UI copy, metadata, or docs.
- Prefer small, focused components and clean architecture over unnecessary abstraction; no global
  state library unless a real need appears.

## Secrets policy (applies to this site and every linked repo)

- `.env` files are **never** committed; every repo's `.gitignore` must list `.env` and `.env.*`
  (with `!.env.example` allowed). Provide a `.env.example` with empty values instead.
- API keys are never hard-coded, including front-end keys (e.g. Google Maps JS keys). Load them from
  a git-ignored file such as `config.js` (with a committed `config.example.js`) or from env vars.
- For this Vite site: anything in `import.meta.env.VITE_*` ends up in the public bundle, so never put a
  secret there. If the site ever needs a private key, it must go through a serverless function.
- Before any push, scan staged files: `git grep --cached -nE 'AIza|mongodb(\+srv)?://|sk-|gh[pousr]_'`.

## Deployment (GitHub Pages)

- Repo: `Oralino/Oralino.github.io` (**public**, live since 2026-09-24), served at https://oralino.github.io
  with `base: '/'` in `vite.config.ts`. No custom domain. Pages source: GitHub Actions.
- Commit identity for this repo: `Oralino <92961231+Oralino@users.noreply.github.com>` (set in the repo's
  git config). Never commit with the owner's real name or email, and never include AI attribution.
- Clean URLs (`/projects/<slug>`) via the 404 fallback: a small plugin in `vite.config.ts` copies
  `dist/index.html` to `dist/404.html` so GitHub Pages boots the app on deep links.
- `.github/workflows/deploy.yml` lints, builds and deploys on push to `main`, so every push to `main`
  goes live. On pull requests into `main` it runs only lint + build (the `build` check), with no deploy.
  (The build job skips itself if the repo is ever made private again.)
- **Every change goes through a pull request** (owner decision, 2026-12-05): work on a branch, open a PR
  into `main`, and merge only after the `build` check is green. Never push straight to `main`. Pushing and
  merging still happen only when the owner asks.

## Guidelines

- Must be responsive (mobile first) and accessible (semantic HTML, alt text, keyboard navigable,
  respects `prefers-reduced-motion`).
- Support Dark (default) and Paper themes on non-map routes; keep the Map in its Paper ruins palette.
- Don't add dependencies without a clear reason.
- Never commit secrets; none of the linked projects' `config.yaml` / `.env` / `config.js` files belong here.
- Identity and privacy: `src/assets/owner/portrait.webp` is allowed under the handle **Oralino**. Still
  no real name, email, phone, location, work history, or resume anywhere in the site or committed files
  (see `brain/product/CONTENT.md` → About).
