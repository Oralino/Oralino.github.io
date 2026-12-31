# DESIGN.md

Visual source of truth for the portfolio site. Two modes share a fixed top-right switch (`Map` | `Projects`): an overgrown-ruins 2D pixel map at `/` and an archival dossier projects showcase at `/projects`, `/projects/:slug`, and `*`.

## Core rules

- **Two modes, iris transition**: Switching between Map (`/`) and Projects (`/projects`), or toggling Dark/Paper themes on non-map routes, plays a radial `.iris` wipe (`560ms` close, `80ms` open; instant under `prefers-reduced-motion`).
- **Identity**: Handle **Oralino** only, with an optional portrait (`src/assets/owner/portrait.webp`, alt `"Portrait of Oralino"`). No real name, email, phone, location, work history, or resume anywhere.
- **Zero middle dots**: Never use middle-dot or bullet separators between inline metadata tokens (e.g. course codes and names, tech tags). Use spacing, square stamps, or separate chips.
- **Plain, factual copy**: Section titles are plain (`Featured`, `AI`, `Game tools`, `Utilities`, `Coursework`).
- **Cursors**: pixel cursors in the palette (`src/assets/cursors/`, 32px or smaller, ink outline around a paper fill so they read on Dark and Paper): arrow by default, hand on links and buttons (including whole-card links and screenshot buttons), I-beam over readable text, crosshair on the map while click-to-move is on (hand over boards, signs, doors and portraits), not-allowed on disabled controls. Set with CSS `cursor: url()` via `--cursor-*` tokens in `index.css`, each with a system fallback; touch screens never show them.
- **Accessibility and motion**: WCAG AA contrast, visible `:focus-visible` outline (`2px solid var(--focus)`, offset `3px`; gold in Dark, dark gold in Paper so it clears 3:1), semantic landmarks, a skip link as the first tab stop on every route (on the map it opens `/projects`), 24px minimum tap targets, and `prefers-reduced-motion` support disabling grain/animations/iris/deck transforms.

## Palettes

Tokens live in `src/index.css` under `:root, [data-theme='dark']` and `[data-theme='paper']`, mapped to Tailwind v4 `@theme` utilities (`bg-bg`, `bg-surface`, `text-text`, `text-muted`, `border-border`, `border-border-strong`, `text-accent`, `bg-accent`). Dark is the default on first load (`index.html` inline script + `localStorage`).

| Token | Dark (default) | Paper | Role |
|---|---|---|---|
| `--bg` | `#181714` | `#e2dac4` | Page background |
| `--bg2` | `#22201c` | `#d6ceb6` | Surface / card background |
| `--ink` | `#e2dac4` | `#26231e` | Primary text and strong borders |
| `--muted` | `#9b9380` | `#574f42` | Secondary copy and muted labels (4.5:1 on `--bg2`) |
| `--red` | `#dd6a5a` | `#933226` | Crimson accent, course badges, markers (4.5:1 as small text) |
| `--gold` | `#c99d4b` | `#b08538` | Active highlights (decorative, not text) |
| `--focus` | `#c99d4b` | `#7a5a1c` | Focus outlines (3:1 on every surface) |
| `--line` | `#3a362e` | `#b4ab94` | Hairline dividers and chip borders |
| `--shade` | `#0e0d0b` | `#26231e` | Vignette, iris, and deck depth veil |

- **Map mode (`/`)** always uses the Paper palette plus overgrown-ruins accents (`#d2c9b0`, `#aba28b`, `#7e876a`, `#5d664f` — an 8-colour palette with zero 1-px Bayer floor dithering). The `Dark | Paper` switch is hidden while on `/`.

## Typography

Loaded locally via Fontsource packages (never a CDN):

- `--sans`: **Libre Franklin Variable** (`@fontsource-variable/libre-franklin`) — headings, body copy, card titles.
- `--mono`: **Courier Prime** (`@fontsource/courier-prime`, 400/700) — kickers, buttons/tickets, spec labels, tech stamps, course codes, nav links, HUD.
- `--pixel`: **Silkscreen** (`@fontsource/silkscreen`, 400/700) — pixel map building signage (`document.fonts.load('8px Silkscreen')` before baking).

## Projects mode (`/projects`, `/projects/:slug`, `*`)

1. **Top bar & controls**: Sticky `.topbar` on `/projects` (`■ Oralino` wordmark + smooth-scroll section links). Fixed top-right `ModeControls` (`Map` | `Projects`, plus `Dark` | `Paper` on non-map routes).
2. **Hero dossier card**: Framed container (`border-border-strong`, `rounded-[2px]`) with corner brackets, rotating architectural reticle, `portrait.webp` cameo (monochrome sepia fading to full colour on hover), staggered `Oralino` display letters, `site.tagline`, and two `.ticket` actions (`See the projects`, `Walk the map`).
3. **Tech marquee**: Continuous horizontal strip (`aria-hidden="true"`) from `topTech(projects, 10)`. Pauses on hover; a `Pause` / `Play` button at its left end stops it (left because the folio rail covers the right edge), hidden under reduced motion.
4. **Stacked book card-deck**: Scroll-driven 2-card shuffle-swap across 5 sections (`01 Featured` 3-col `.posters`, `02 AI` GradPath AI `.feature` + 3-frame `.filmstrip`, `03 Game tools` 2-col `.hcard`, `04 Utilities` 2-col `.hcard`, `05 Coursework` `.ledger` with crimson course codes). Swapping cards keep `--op: 1` with `.deck-card::after` `--veil` shading so text never bleeds through. Unwraps into a static vertical stack at `<= 900px` and under `prefers-reduced-motion`. Right-edge `.folio-rail` (`00`–`06`) shows at `>= 1240px`.
5. **Finale & footer**: `"Rather take a walk?"` with `Walk the map` and `GitHub` tickets, followed by `Oralino 2026` and `github.com/Oralino`.

## Detail page (`/projects/:slug`), 404 (`*`), and shared UI

- **UI primitives** (`src/components/ui/`):
  - `ButtonLink`: `.ticket` style (`rounded-none`, `border-border-strong`, `5px` left accent bar in crimson for primary or ink for secondary, uppercase bold mono).
  - `CourseBadge`: square (`rounded-none`) crimson border (`border-accent`) with bold crimson mono code (`aria-label="Course <code>"`).
  - `TechList`: square `.stamp` chips (`rounded-none`, `border-border`, `bg-bg`, uppercase bold mono).
  - `SpecList`: ruled dossier `<dl>` inside `rounded-[2px] border border-t-[3px] border-border-strong bg-surface`.
- **Project detail (`ProjectPage.tsx`)**: `pt-20 sm:pt-16` clearance for `ModeControls`, top links (`← All projects` to `/projects`, `Walk the map` to `/`), header with `CourseBadge` + course name (or `■ Personal project`), store/release/repo `ButtonLink`s in that order, only the first one primary (repository link omitted when `repoUrl` is unset for private repos `daeva-kit` and `powertray`), 12-col grid with sticky `SpecList` aside (4 cols) and main column (8 cols).
- **Map popup images**: every screenshot is shown whole and centred in the 16:9 frame (`object-fit: scale-down`), never cropped or enlarged past its own size; its thumbnails use `contain`.
- **Detail gallery**: Crisp full-colour screenshots with subtle hover zoom (`scale-[1.025]`, no dither filter), opening an in-page zoomed lightbox card (`ImageLightbox`) with prev/next navigation instead of a new tab, lead/portrait 2-col pairing (`LEAD_MAX_HEIGHT = 640`, `REST_MAX_HEIGHT = 384`, per-image `maxWidth` so layout space is reserved), an `imageCredit` line under the gallery when the pictures show licensed third-party material, followed by `Overview` and `Features` with crimson-bordered ribbon headings.
- **Not found (`NotFoundPage.tsx`)**: Framed dossier panel with `404 // PAGE NOT FOUND` crimson mono kicker, requested path in mono, and ticket links to `/projects` (`All projects`) and `/` (`Walk the map`).

## Pixel map mode (`/`)

- **Overworld (`1320 x 980`)**: Sun-bleached concrete avenues, mossy meadows, ponds, circular Central Plaza with clipped flagstones, 3 Featured notice boards (7 px gold/red striped awnings), and a `WELCOME` terminal kiosk.
- **Constant pixel zoom**: `SCALE = 3` on viewports `>= 600px` wide and `SCALE = 2` below `600px`, so wider screens reveal more of the ruins rather than scaling sprites up.
- **4 landmark buildings + interiors**: `AI`, `GAME TOOLS`, `UTILITIES`, and `COURSEWORK` (plain labels, no project count suffixes). Walking into a doorway step-fades into a themed gallery room with framed wall portraits, miniature 8-colour thumbnails snapped to the ruins palette from each project's lead image, and `frontOnly: true` trigger guards on partition portraits.
- **Avatar & companion**: `14 x 18` silver-haired dark-cloaked wanderer with 2-frame walk animation plus a floating pale geometric companion relic whose eye shifts between gold (idle) and crimson (near an interactable).
- **Controls & dialog**: WASD / Arrows to move, Shift to run, F / Enter to interact, Esc to close; optional desktop **click to move** (toggle in the hint bar, off by default, remembered in `localStorage`; clicking a board, sign or door walks there and opens it; a red pixel X marks a plain destination; any key or joystick input cancels the walk); coarse-pointer touch joystick + action button (`READ` / `ENTER` / `EXIT` / `VIEW`) with a plain, unboxed caption above it naming the target (the dark desktop prompt box is hidden on touch so nothing else looks tappable); skip link to `/projects` as the first tab stop (rendered by `RootLayout`). `MapDialog` is accessible HTML (`role="dialog"`, `aria-modal="true"`, focuses Close on open, restores focus to canvas on close) showing full-colour screenshots, thumbnail switcher, tech stamps, external `GitHub` / `Download` actions only when public URLs exist, and an in-world expandable **Project page** dossier card over the map (with an option to open `/projects/:slug`).
