# CONTENT.md

Source of truth for **what the site says**: projects, descriptions and copy. `brain/design/DESIGN.md` covers how it
looks; `CLAUDE.md` covers how it's built. The site reads this content from `src/data/projects.ts`;
update this file first, then mirror the change there.

Currently in `src/data/projects.ts`: every project below with a **public** repo, plus PowerTray and
Daeva Kit, which are private by the owner's choice (not open source) and listed without repo or release
links. Private coursework is not listed yet (decision pending in `brain/work/TASKS.md`).

Rules:
- Pull project descriptions from each project's README and code. Never invent features, metrics or results.
- Only link a repo if it is public. Private repos can be listed without a repo link, or omitted.
- Never embed or reproduce assignment spec PDFs, lecture slides or exam material (they belong to the
  instructors). Exam work is never published.
- Items marked **TODO (owner)** need input from Oralino; don't fill them with guesses.

## About

The site shows **projects only** under the owner's handle. The owner's portrait (`src/assets/owner/portrait.webp`, alt `"Portrait of Oralino"`) is allowed under the handle **Oralino**, but still no personal details: no real name, email, phone, location, work history, education details or resume. Employers get the resume through the application itself. The owner's resume is kept locally in the git-ignored `private/` folder as a reference; never commit, serve or quote personal details from it.

- Display name: **Oralino** (GitHub handle; confirmed by owner)
- Tagline (`src/data/site.ts`, provisional): `Windows utilities, game tools, machine learning and web apps. Personal projects and university coursework, with the code on GitHub.` (**TODO (owner)**: confirm or replace if desired)
- Links: GitHub https://github.com/Oralino (the only contact link)
- Site grouping (5 areas across both Map buildings/plaza and Projects card-deck):
  - **Featured** (3): Central, PowerTray, Clipper for YouTube
  - **AI** (1): GradPath AI
  - **Game tools** (6): Daeva Kit, Aion2 Crafting Calculator, TL Stat Calculator, iLvl Upgrade Odds, TL Marketplace Trackers, TNL API Scrapper
  - **Utilities** (2): Agent Progress Mod, Simple Video Editor
  - **Coursework** (8): AI Game Recommender, MAGIC Gamma Classifier, LoL Win Predictor, Parallel Name Sort, Engine Optimizer, Steam Backlog Manager, Match Tracker, Pokédex

## Personal projects

Source folders live in `C:\Documents\Script\`.

| Project | Local folder | Repo | Summary |
|---|---|---|---|
| GradPath AI | `../GradPathHybridRag` | https://github.com/Oralino/gradpath-ai | Adaptive RAG and LangGraph app that turns a job posting and a profile into a cited preparation roadmap for new graduates |
| PowerTray | `../PowerTray` | https://github.com/Oralino/PowerTrayOptimizer (private, not linked) | Windows tray utility that switches to High Performance while games run and plays any game in a floating picture-in-picture window |
| TL Stat Calculator | `../TLStatCalculator` | https://github.com/Oralino/TL-Stat-Calculator | Desktop app for Throne & Liberty combat formulas, hidden stat thresholds and gear trade-offs |
| Simple Video Editor | `../VideoEditor` | https://github.com/Oralino/SimpleVideoEditor | Video trimming and audio mixing tool with drag-and-drop, hardware-accelerated encoding and dual-track volume controls |
| iLvl Upgrade Odds | `../iLvl Upgrade Odds` | https://github.com/Oralino/iLvl-Upgrade-Odds | Desktop app showing the upgrade and failure chance for one attempt at raising an item's level |
| TL Marketplace Trackers | `../Python Test Scrappers` | https://github.com/Oralino/ThroneAndLibertyMarketPlaceTrackers | Python scrapers for the Throne & Liberty marketplace |
| TNL API Scrapper | `../TNLPotentialScrapper` | https://github.com/Oralino/TNL-API-Scrapper | Node.js scraper for Throne & Liberty data |
| Central | `../Central Hub` | https://github.com/Oralino/Central-Hub | Windows desktop app that runs Claude, GPT, Gemini and local models as one team of coding agents, and swaps models in the middle of a chat |
| Clipper for YouTube | `../YouTube Clipper` | https://github.com/Oralino/youtube-clipper | Firefox and Chrome extension that clips part of a YouTube video and saves it as an MP4 |
| Aion2 Crafting Calculator | `../Aion2 Crafting Calculator` | https://github.com/Oralino/aion2-crafting-calculator | Windows desktop app for AION 2 that works out a craft's real cost and profit, reading market prices from the screen |
| Daeva Kit | `../Cube Finder` | https://github.com/Oralino/daeva-kit (private, not linked) | Windows toolkit for AION 2 that reads the game's own network traffic for a minimap radar, ping meter, skill cooldowns and pet tracking |
| Agent Progress Mod | `../Agent Progress Mod` | https://github.com/Oralino/agent-progress-mod | Claude Code mod that shows a progress band and a team panel while the main session delegates work to subagents |

Not yet on GitHub (confirm before including): `Daily Job Search Agent`, `job_search_agent`.

Featured on the home page: Central, PowerTray, Clipper for YouTube (owner decision, 2026-12-31: Central replaced Daeva Kit).

## Coursework (McMaster University)

Source folders live in `C:\Documents\McMaster\`. Show these in a separate "Coursework" section, tagged
with the course code, and label them as course projects.

Visibility policy: **course projects are public, assignments are private** (exception: 4WP3-Assignment2
stays public by choice).

Not on the site, by owner decision:
- **Khronos** (https://github.com/Oralino/Khronos, Fanshawe College, 2021): C++ calendar-conversion
  library. 48 of its 49 source files are the instructor's copyrighted framework ("may be used and/or copied
  only with the written permission of Garth Santor/Trinh Han"); the owner completed the implementations.
  Left off on 2026-09-24; don't re-add without asking.

| Project | Course | Local folder | Repo | Visibility | Summary |
|---|---|---|---|---|---|
| AI Game Recommender | 4AI3 (Artificial Intelligence) | `McMaster/4AI3/Project/GameRecommender` | https://github.com/Oralino/4AI3-GameRecommender | public | Hybrid Steam game recommender combining content-based, sentence-embedding and collaborative models, with Steam library import |
| MAGIC Gamma Classifier | 4DA3 (Data Analytics) | `McMaster/4DA3/Project` | https://github.com/Oralino/4DA3-MAGIC-Gamma-Classifier | public | Fisher's Linear Discriminant vs Random Forest on the UCI MAGIC Gamma Telescope dataset, with confusion matrices and ROC/AUC |
| LoL Win Predictor | 4DM3 (Data Mining) | `McMaster/4DM3/Course Project` | https://github.com/Oralino/4DM3-LoL-Win-Predictor | public | kNN, logistic regression and AdaBoost implemented from scratch to predict ranked League of Legends matches from 10-minute stats |
| Parallel Name Sort | 4CC3 (Concurrent Computing) | `McMaster/4CC3/Project/Project` | https://github.com/Oralino/4CC3-Parallel-Name-Sort | public | Depth-limited parallel quicksort of 100,000 names using Parallel.Invoke |
| Engine Optimizer | 4SA3 (Software Architecture) | `McMaster/4SA3/Project/Project 1` | https://github.com/Oralino/4SA3-Project1 | public | MVC desktop app for editing game Engine.ini tweaks per GPU, using an object-pooled MongoDB connection, Google Maps Places lookup and Strategy-pattern JSON/INI export |
| Steam Backlog Manager | 4WP3 (Web Programming) | `McMaster/4WP3/Project 1/Project 1` | https://github.com/Oralino/4WP3-Project1 | public | Server-rendered CRUD app for tracking a game backlog |
| Match Tracker | 4WP3 | `McMaster/4WP3/Project 2/Project 2` | https://github.com/Oralino/4WP3-Project2 | public | REST API with a React Native client for logging game matches (character, kills, KDA) |
| Pokédex | 4WP3 | `McMaster/4WP3/Assignments/Assignment 2` | https://github.com/Oralino/4WP3-Assignment2 | public | Express server and frontend that fetches and displays Pokémon data |
| Remember Your Landmarks | 4WP3 | `McMaster/4WP3/Assignments/Assignment 1` | https://github.com/Oralino/4WP3-Assignment-1 | private | Vanilla HTML/CSS/JS Google Maps app for saving landmarks with photos, descriptions and coordinates |
| Drug Info App | 4WP3 | `McMaster/4WP3/Assignments/Assignment 3/assignment4` | https://github.com/Oralino/4WP3-Assignment3 | private | Next.js + Tailwind CRUD app backed by json-server |
| Dining Philosophers | 4CC3 | `McMaster/4CC3/Assignment` | https://github.com/Oralino/4CC3-Dining-Philosophers | private | C# threaded dining philosophers simulation with live state display and deadlock detection |
| 4AI3 Assignments | 4AI3 | `McMaster/4AI3` | https://github.com/Oralino/4AI3-Assignments | private | Jupyter notebook assignments |

## Project detail copy

Overview and feature list for each detail page, written from the repo's README, or from the code
where there was no README. Figures are the projects' own printed results. Mirrored in
`src/data/projects.ts`.

**Central**: A Windows desktop app that brings Claude Code, Codex, Antigravity, API and local models together. Give it a goal and a lead agent splits it into tasks, hands each one to the agent you chose for that kind of work, and has the result reviewed before it is merged. Every worker gets its own copy of the code, so agents never overwrite each other or your files. It uses the logins you already have, and it can be followed and answered from a phone.
- Build jobs: a lead agent plans the work on a live task board, each worker writes in its own git worktree, and the result goes through review, QA and a pull request before it is merged
- Swap models in the middle of a chat: the new model gets a short summary or the full history and carries on where the last one stopped
- Chats from Claude Code, Codex, Antigravity, APIs and local models (Ollama, Strata) in one sidebar, with changes, files, a terminal and a browser beside the conversation
- A roster that sets who leads, writes and reviews, with a model and effort level for each member
- Usage page with how much of each plan is used, when it resets and whether you are on pace to run out, plus tokens and API costs by provider, model and chat
- Phone version as a home-screen app over your own Tailscale network, with chats, jobs, approvals and the terminal; risky steps ask for a fingerprint or face by default
- API keys kept in Windows Credential Manager, and self-updates that check the signature of every update

**PowerTray**: A Windows utility that sits in the system tray and switches Windows to the High Performance power plan while the games you choose are running, then back to Balanced when they close. It can also play any game, launcher or open window as a floating picture-in-picture player, like a browser's pop-out video: the game keeps running at full resolution on an invisible virtual monitor while a small always-on-top window shows it live and passes your mouse and keyboard through.
- Watches the configured game processes with psutil and switches power plans through Windows powercfg
- Picture-in-picture for any game, launcher or open window: a live DWM thumbnail of the game, which runs on a virtual monitor from the bundled Virtual Display Driver
- Click into the PiP to play: the mouse and keyboard go to the game, and holding Alt gives the cursor back
- Switches a fullscreen game to windowed for the PiP and back afterwards, and remembers each program's PiP size
- Sidebar window with Home, Games, Launchers, Open windows, Updates and Settings pages; drag in .exe files or shortcuts, which keep their launch arguments
- Tray menu with the games' extracted icons, Launch in PiP and Steam Library, plus self-updates checked by size and SHA-256

**Daeva Kit**: A Windows toolkit for AION 2: one tray app with a page per tool. It reads the game client's own network traffic and the screen, then draws click-through overlays over the game: a radar that marks nearby cubes on the minimap with their distance and direction, markers on the world map, a ping meter with lag alerts, skill cooldown and buff icons, and a panel for the pet souls you're farming. It never sends or changes packets, touches the game's memory or automates input.
- Read-only packet capture with Scapy and Npcap, decoding the game's LZ4-compressed messages; works through ping boosters like ExitLag via loopback capture
- Minimap radar for cubes and enemy kisks with distance rings, a line to the nearest cube and toasts; finds the minimap on screen by itself and learns new spawn types from clips you mark in game
- Ping meter with the in-game ping, the network round-trip and the last minute's maximum, and lag alerts that say whether a spike came from the PC, the network or the server
- Skill cooldown and buff icons you place anywhere over the game, with key capture and snapping into rows; skill names and icons from NC's public character pages
- Pet panel with the souls the pet you're farming needs for its next level, and which monsters in view drop pet souls
- World map markers with a category filter, and a bar at the minimap with Stop, the ping, the weather from Open-Meteo and a button for the NotMeter DPS meter
- Tray app with a setup checklist, Start with Windows, a global Play / Stop hotkey and self-updates checked by size and SHA-256; overlays hidden from screen capture

**Aion2 Crafting Calculator**: A Windows desktop app for AION 2 that works out what a craft really costs and whether it's worth doing. Pick a recipe and it lays out the whole combo chain tier by tier, using your in-game success chance and the 25% combo chance to work out how many crafts each tier needs. Press F10 on the in-game market and it reads the listed prices straight from the screen, then shows the total cost and the profit after the 10% market tax.
- Every craftable weapon, armour and accessory recipe with its full combo chain, with search that matches words in any order
- Crafts, successes and combos per tier from your success chance and the 25% combo chance, counting that failed crafts use up the item from the tier below
- Total cost, the value lost to failed and non-combo crafts, and profit after the 10% market tax, including the chance of the Splendent version at the top tier
- F10 market capture: OCR with RapidOCR and digit template matching reads each listed item's lowest price, and skips anything it can't read clearly instead of guessing
- Planned crafts per tier and already-bought Splendent pieces adjust the tiers below them
- Prices stored locally in SQLite; packaged as a Windows .exe with PyInstaller

**Clipper for YouTube**: A browser extension for Firefox and Chrome that clips part of a YouTube video and saves it as an MP4 to share. It adds a Clip button to the YouTube player and to Shorts: set a start and end on a trim bar, preview the clip, pick a quality up to 4K and save it. The clip is copied from YouTube's own data instead of being recorded, so it usually takes seconds and keeps YouTube's quality. Everything happens in the browser, with no accounts or servers.
- A Clip button in the YouTube player controls, and beside Shorts next to Share
- A trim bar for the start and end, which can also be typed or taken from the current playback position
- A preview inside the panel with its own position and volume sliders, while the video you're watching plays on
- Saves at the quality you pick, up to 4K, by copying YouTube's own data; if that isn't possible, it records the clip in real time instead
- Starts exactly at the chosen time: for H.264 and VP9, only the frames up to the next keyframe are encoded again with WebCodecs, and the rest stays an exact copy
- Optional upscaling and sharpening with WebGL 2, to at most 4K
- Firefox and Chrome builds from one Manifest V3 codebase, with no data collection; unit-tested with Vitest
- Store link: Firefox Add-ons, https://addons.mozilla.org/en-US/firefox/addon/clipper-for-youtube/ (Chrome installs from the GitHub release)

**Agent Progress Mod**: A Claude Code mod (`team-progress`) that shows what a session and its subagents are doing while the main session plans a task and delegates parts of it. A band above the prompt shows the current task and its progress, and a team panel lists every subagent with its model, steps, tokens, estimated cost and time. It installs with one command and needs no setup.
- Progress band above the prompt: the task title, its tier if the session sizes tasks, the phase (Triage, Plan, Build, Review, QA, Commit), a progress bar and tasks done out of planned
- Team panel (`/team` or the band's Team button) with the running, finished and planned subagents of the current task, plus the main session's own tokens and cost; it opens by itself once per task when work is first delegated
- Two reporting tools: `progress` for the main session and `step` for subagents; the mod adds the instructions to the system prompt and to each subagent's brief, so nobody has to configure it
- Model, tokens, cost and time come from Claude Code's own events, so every subagent shows up even if it reports nothing; costs are estimates from a built-in price table
- Works with any agent type, built-in, custom or from a plugin; each type gets its own color that it keeps across runs and sessions
- Reports ride along with another tool call instead of taking a turn of their own, to keep the token cost low; a failure inside the mod never blocks an agent or tool call

**TL Stat Calculator**: A desktop calculator for Throne and Liberty's combat formulas. Each tab covers one mechanic, such as evasion, critical hits, heavy attacks, skill damage or crowd control, and turns your stats and the enemy's into an actual percentage chance or damage number. A trade-off tab compares two gear loadouts to show which one saves more HP against critical hits.
- Evasion, critical hit and heavy attack chance from your stats against the enemy's
- Final critical and heavy damage after boosts and resistances
- Net skill damage modifier from Skill Damage Boost against Skill Damage Resistance
- Defense changes shown as actual incoming damage reduction
- Option A vs Option B loadout comparison against incoming critical hits
- Status effect and crowd control hit and miss probabilities

**Simple Video Editor**: A desktop tool for trimming clips and mixing their audio without opening a full editor. It previews video with VLC, exports through FFmpeg, and can fetch a video straight from a YouTube URL. Game and mic audio are balanced separately, and exports either copy the video stream as is or re-encode it on the GPU.
- Video trimming with timeline preview and resolution scaling
- Asynchronous processing with encoding progress tracking and cancellation cleanup
- Multi-track audio mixing and stream passthrough
- Hardware-accelerated encoding through NVIDIA NVENC, AMD AMF and Intel QSV
- Drag-and-drop video loading and YouTube fetching through yt-dlp
- Configurable export settings and dependency validation for VLC and FFmpeg

**iLvl Upgrade Odds**: A desktop app that shows the odds of a single item-level upgrade attempt. Pick an item type and current item level to see the chance of upgrading, the chance of failing, and the odds of every possible jump up to +5 levels. The odds come from a public Google Sheet; the app ships with a built-in copy and can update from the sheet.
- Upgrade and failure chance for one attempt; an attempt never lowers the item level
- Odds of every outcome, from staying at the same level to +5 levels
- Averages: levels gained per attempt, attempts per +1 iLvl and attempts until any upgrade
- Weapon, armor and accessory odds side by side
- Failure-chance chart across iLvl 51–90; click the chart to jump to a level
- Updates from the source Google Sheet, with a built-in copy for offline use

**TL Marketplace Trackers**: Python experiments for reading Throne and Liberty marketplace prices without logging into the game. Playwright loads the tracker sites in a browser and captures their JSON responses; two PyQt6 desktop apps show the prices in a filterable table, and a FastAPI version serves the same data as an API for a Node.js front end.
- Captures JSON from the sites' network responses with Playwright instead of parsing HTML
- Finds the main dataset by searching the nested JSON for its largest list
- PyQt6 desktop tables with live refresh and filtering
- FastAPI endpoint backed by a background scrape loop

**TNL API Scrapper**: A Node.js service that keeps an up-to-date copy of Throne and Liberty potential-item prices and serves it as JSON. Playwright opens the tracker site with a saved browser session and captures the site's own API response; Express serves the cleaned-up data, refreshed every five minutes.
- First run opens a visible browser to log in; later runs reuse the saved session headlessly
- Captures the site's API response instead of scraping the page
- Keeps only each item's name, kind, listing counts and floor price
- Refreshes in the background every 5 minutes, with a pending status until the first scrape finishes

**AI Game Recommender (4AI3)**: A desktop app that recommends Steam games based on the games you already play. It blends content-based matching on game metadata, semantic matching with sentence embeddings, and collaborative filtering on player playtime, and shows how much each model contributed to every suggestion.
- Search games with autocomplete, or import a library from Steam by SteamID64
- Content-based model on game metadata (TF-IDF)
- Semantic model using all-MiniLM-L6-v2 sentence embeddings
- Collaborative filtering on user playtime data
- Per-game breakdown of each model's contribution
- CustomTkinter dark-mode interface with game cards

**MAGIC Gamma Classifier (4DA3)**: Classifies events from the UCI MAGIC Gamma Telescope dataset as gamma-ray signal or hadron background, comparing Fisher's Linear Discriminant with a Random Forest. The Random Forest reached 87.8% accuracy (AUC 0.93) against 78.7% (AUC 0.84), at the cost of a much longer training time.
- Standardizes the 10 image features with a 75/25 train/test split
- Trains Fisher Linear Discriminant Analysis and Random Forest classifiers
- Reports accuracy, training and testing time, and confusion matrices
- ROC curve and AUC comparison

**LoL Win Predictor (4DM3)**: Predicts whether the blue team wins a high-Diamond ranked League of Legends match using only stats from the first 10 minutes. k-nearest neighbours, logistic regression and AdaBoost are implemented from scratch and compared on accuracy, speed and cross-validation; kNN and logistic regression both reach an AUC of 0.80.
- kNN, logistic regression and AdaBoost written by hand with NumPy
- Feature normalization and cross-validation
- Accuracy and training/testing time comparison
- Confusion matrices and a ROC curve comparison

**Parallel Name Sort (4CC3)**: A C# console app that sorts 100,000 names by last name, then first name. The quicksort runs its recursive partitions in parallel with Parallel.Invoke up to a depth based on the CPU core count, then falls back to sequential sorting, and times the run with Stopwatch.

**Engine Optimizer (4SA3)**: A Tkinter desktop app for keeping game Engine.ini tweaks organized by game and GPU. It is structured as MVC, stores profiles in MongoDB through an Object Pool that reuses connections, and uses the Strategy pattern to export a profile as JSON or raw INI.
- Save, load and delete a profile per game with its GPU and Engine.ini tweaks
- Import and export .ini files, with an expanded editor for long configs
- MongoDB storage through an Object Pool that reuses client connections
- Strategy-pattern exporters for JSON and raw INI
- Google Maps Places search for nearby PC shops

**Steam Backlog Manager (4WP3)**: A server-rendered web app for tracking a game backlog: what you're playing, what you've finished and what's next. Express handles the routes, SQLite stores each game's status, playtime and rating, and Mustache templates render the pages with Bootstrap.
- Add, view, edit and delete games with their status, playtime and personal rating
- Sort the library by title, rating or playtime
- MVC structure: Express routes, SQLite model and Mustache views in separate modules
- Backend validation with the form re-rendered showing the error

**Match Tracker (4WP3)**: A mobile and web app for logging game matches, with a React Native (Expo) client and an Express and SQLite REST API. Matches are grouped into collapsible folders by game, and each one records the character played, kills and KDA.
- Collapsible folders that group match history by game
- Create, view, edit and delete matches through the REST API
- Native alert dialogs on iOS and Android, browser confirmations on the web, chosen with Platform.OS
- Clear one game's matches with parallel Promise.all requests, or wipe all data
- Input validation on the client and parameterized SQL queries on the server

**Pokédex (4WP3)**: A small Express app that looks up any Pokémon through PokéAPI. The front end sends the search to the server, which returns the sprite, height and weight, plus the Pokédex entry and wild encounter locations when those options are ticked.
- Express route that calls PokéAPI with axios
- Optional species lookup for the first English Pokédex entry
- Optional encounter lookup for up to three wild locations
- Clear error message when a Pokémon doesn't exist

## Screenshots and media

Existing images that can be reused (copy into `src/assets/projects/<slug>/`, optimized):
- AI Game Recommender: `slideshow_plot_cluster_map.png`, `slideshow_plot_model_weights.png`, `slideshow_plot_breakdown_RIFT.png`
- MAGIC Gamma Classifier: `ROC_Comparison.png`, `CM_Random_Forest.png`, `CM_Fisher_Linear_Discriminant.png`, `Results.png`
- LoL Win Predictor: `ROC_Curve_Comparison.png`, `Confusion_Matrix_*.png`
- Engine Optimizer: UML diagram (currently a PDF; export an image if wanted)

In use (WebP in `src/assets/projects/<slug>/`). Every project detail page has at least one image:
- From repo READMEs: Simple Video Editor, iLvl Upgrade Odds, TL Marketplace Trackers,
  Match Tracker (2), Aion2 Crafting Calculator, Agent Progress Mod (3: band,
  panel with agents running, agent colors)
- Captured by running the project: Steam Backlog Manager (3, local run at 1440×900), Parallel Name Sort
  (console window), Engine Optimizer (real window with a **sample** profile; the MongoDB cluster no
  longer resolves), Pokédex (search result and error state), TL Stat Calculator (Def vs Crit Res tab)
- Provided by the owner: PowerTray (8: Home, Games, Launchers, Settings and Updates pages and the tray
  menu from v1.5.0, the PiP composite on a white canvas on purpose, and an in-game shot of a PiP over
  AION 2; the Open windows page is left
  out because it shows the owner's real windows), Daeva Kit (13: the v2.0.1 app pages from
  `../Cube Finder/brain/design/screenshots` except DPS, plus four in-game overlays from
  `../Cube Finder/screenshots`, sample data; the Weather page shows the owner's real city, kept by
  owner decision on 2026-11-22)
- Provided by the owner: GradPath AI (6, from `../GradPathHybridRag/private/portfolio-screenshots`: Ask, source search,
  a cited answer, plan progress, roadmap, profile; sample data, the signed-in banner shows only the public GitHub handle)
- Provided by the owner: Central (6, from `../Central Hub/brain/design/readme`; the timezone next to a
  limit's reset time is covered in `model-switch.webp`, because the site shows no location)
- Provided by the owner: Clipper for YouTube (4: the store pictures from
  `../YouTube Clipper/assets/store`; the add-ons manager card was removed by owner decision, 2026-12-31). The video in them is by Ariel Grausbard,
  CC BY 3.0, and must stay credited (`imageCredit` in `projects.ts`)
- Plots: AI Game Recommender, MAGIC Gamma Classifier, LoL Win Predictor (listed above)
- TNL API Scrapper: no image by owner decision (the tracker site needs a login to return data)

Captured screenshots were also added to the READMEs of 4CC3-Parallel-Name-Sort, 4SA3-Project1,
4WP3-Assignment2 and TL-Stat-Calculator. Before adding any screenshot, check it for personal details
(usernames, file paths, location, account names) and get owner approval.
