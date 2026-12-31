# TASKS.md

Development tracker. Move items between sections as they progress; newest completed items go on top.
Owner-only items are marked **(owner)**.

## Current

- [ ] **(owner)** Write a project-focused tagline (`CONTENT.md` → About)
- [ ] **(owner)** Decide whether private coursework (Landmarks, Drug Info App, Dining Philosophers,
      4AI3 Assignments) appears on the site without repo links, or is left out
- [ ] **(owner)** Decide whether the job search agents go on GitHub / the site

## Next

- [ ] Deploy workflow: bump `actions/configure-pages` / `upload-pages-artifact` when Node 24 versions ship
      (GitHub warns their Node 20 runtime is deprecated)

## Done

- [x] Map popup shows every project picture whole instead of cropping it to 16:9 (all 59 checked)
- [x] Central added as a featured project (6 README pictures) in Daeva Kit's place; Daeva Kit moved to Game
      tools, whose map room is wider for a sixth portrait. Clipper for YouTube updated for v1.1.2: new copy,
      4 store pictures (add-ons manager picture removed), a Firefox Add-ons link (`store`) and the CC BY credit for the video in them
      (`imageCredit`). Social preview re-rendered with the new plaza board
- [x] Accessibility gaps from the map vs projects audit: 24px tap targets (map click-move toggle, header section links, folio rail, detail spec links); detail Overview/Features are `h2` on the page (`h3` in the map dialog); Pause/Play button on the tech marquee; the map's skip link is now the first tab stop
- [x] Map touch prompt: on touch screens the dark interact box is gone (testers took it for a button); the action button keeps the verb (`VIEW`) and a plain caption above it names the target. Desktop keeps `[F] VIEW <name>`
- [x] Pixel custom cursors (arrow, hand, I-beam, map crosshair, not-allowed) as `--cursor-*` CSS tokens with system fallbacks
- [x] Map click-to-move (desktop toggle in the hint bar, off by default): A* grid pathfinding around the scene's own collisions (`src/map/pathfind.ts`), click a marker to walk up and open it
- [x] Accessibility and 320px pass: featured card no longer overflows at 320px; 24px back links; WCAG AA contrast for Paper muted/red and Dark red, new `--focus` token (3:1 focus ring in Paper); skip-to-content link and focus moved to `<main>` on navigation; map h1, canvas `role=img`, a single status region for the interact prompt; MapDialog Back keeps focus in the dialog; named folio rail links and `aria-current` on section links
- [x] Social preview (`public/og-image.png`, 1200 x 630, Open Graph + Twitter tags) and `public/apple-touch-icon.png` (180 x 180), both rendered from the map engine
- [x] Map touch controls: interact prompt moved above the joystick and action button on narrow touch screens; `[F]` hint hidden on touch
- [x] **Two-mode interactive map and archive redesign**: interactive overgrown-ruins pixel map at `/` (`1320 x 980` overworld, constant zoom, 4 enterable area interiors with 8-colour wall portraits, `14 x 18` wanderer + companion relic, accessible `MapDialog`), archival dossier projects showcase at `/projects` (Dark/Paper themes, Libre Franklin / Courier Prime / Silkscreen fonts, portrait cameo under handle Oralino, stacked book card-deck shuffle-swap across 5 areas, folio rail, iris wipe), restyled detail (`/projects/:slug`) and 404 (`*`) pages, and updated `DESIGN.md`, `CLAUDE.md`, `CONTENT.md`
- [x] GradPath AI added as a personal project (public repo, 6 owner screenshots from its private/portfolio-screenshots)
- [x] PowerTray: owner's in-game PiP shot (a game in PiP over AION 2) added as the last, full-width image
- [x] New screenshots for PowerTray v1.5.0 (7, Open windows page left out: it shows the owner's
      real windows) and Daeva Kit v2.0.1 (13: app pages plus in-game overlays; real city on the Weather
      page kept by owner decision); both stacks now list PyQt6 instead of Tkinter/CustomTkinter
- [x] Agent Progress Mod added (public repo, no releases so no Download button; 3 README screenshots)
- [x] Featured projects set to Daeva Kit, PowerTray and Clipper for YouTube
- [x] PowerTray updated for its redesign and picture-in-picture (new copy, owner's screenshots); its repo
      is now private, so the repo and release links are gone. Daeva Kit added (private, no links,
      owner's sample-data screenshots)
- [x] **Launched** at https://oralino.github.io (2026-09-24): history audited (no secrets or personal
      data), commit identity rewritten to Oralino's no-reply address, repo recreated public, Pages source
      GitHub Actions, deploy verified including the `/projects/powertray` deep link
- [x] Images on every project page except TNL API Scrapper (needs a login); captured screenshots added
      to their repos' READMEs; gallery rules recorded in `DESIGN.md` → Imagery

- [x] Overview and features for every project detail page, from each repo's README or code
      (`CONTENT.md` → Project detail copy); READMEs added to TNL-API-Scrapper, 4SA3-Project1,
      4WP3-Project1 and 4WP3-Assignment2
- [x] Site UI built from `DESIGN.md`: tokens, layout, home sections, project detail and 404 pages;
      screenshots for the featured projects; reviewed (code-reviewer) and QA'd (qa-checker)
- [x] Design phase: `DESIGN.md` drafted by design-advisor (adapted from Mono Deploy), approved by owner
- [x] Site scope set to projects only (no personal details); resume kept locally in git-ignored
      `private/`; extra PowerTray / Video Editor / Steam Backlog details added to `CONTENT.md`
- [x] Scaffold React 19 + Vite 8 + TypeScript + Tailwind v4 + React Router v8; oxlint + Prettier
- [x] Typed project data (`src/data/projects.ts`) for all projects with public repos; placeholder pages
      proving routing (home, project detail, 404)
- [x] GitHub Pages setup: `base: '/'`, 404.html SPA fallback, deploy workflow
- [x] Agents (`design-advisor`, `code-reviewer`, `qa-checker`) and `CLAUDE.md` / `DESIGN.md` / `CONTENT.md`
- [x] Course projects published to GitHub with secrets removed; 4SA3-Project1 and 4WP3-Assignment-1
      recreated with clean history
