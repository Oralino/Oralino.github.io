import type { Project } from '../types/project.ts'
import agentColors from '../assets/projects/agent-progress-mod/agent-colors.webp'
import agentBand from '../assets/projects/agent-progress-mod/progress-band.webp'
import agentPanel from '../assets/projects/agent-progress-mod/team-panel-running.webp'
import aiBreakdown from '../assets/projects/ai-game-recommender/breakdown-rift.webp'
import aiWeights from '../assets/projects/ai-game-recommender/model-weights.webp'
import aion2Calculator from '../assets/projects/aion2-crafting-calculator/calculator.webp'
import centralJob from '../assets/projects/central/build-job.webp'
import centralChat from '../assets/projects/central/chat.webp'
import centralSwitch from '../assets/projects/central/model-switch.webp'
import centralPhone from '../assets/projects/central/phone.webp'
import centralRoster from '../assets/projects/central/roster.webp'
import centralUsage from '../assets/projects/central/usage.webp'
import clipperAddonsCard from '../assets/projects/clipper-for-youtube/addons-card.webp'
import clipperButton from '../assets/projects/clipper-for-youtube/clip-button.webp'
import clipperCreate from '../assets/projects/clipper-for-youtube/create-clip.webp'
import clipperQuality from '../assets/projects/clipper-for-youtube/quality-page.webp'
import clipperUpscale from '../assets/projects/clipper-for-youtube/upscale.webp'
import daevaHome from '../assets/projects/daeva-kit/home.webp'
import daevaStopBar from '../assets/projects/daeva-kit/stop-bar.webp'
import daevaPingAlert from '../assets/projects/daeva-kit/ping-alert.webp'
import daevaSpellIcons from '../assets/projects/daeva-kit/spell-icons.webp'
import daevaPetsPanel from '../assets/projects/daeva-kit/pets-panel.webp'
import daevaRadar from '../assets/projects/daeva-kit/radar-page.webp'
import daevaWeather from '../assets/projects/daeva-kit/weather-page.webp'
import daevaSpellsPage from '../assets/projects/daeva-kit/spells-page.webp'
import daevaPingPage from '../assets/projects/daeva-kit/ping-page.webp'
import daevaPetsPage from '../assets/projects/daeva-kit/pets-page.webp'
import daevaWorldMap from '../assets/projects/daeva-kit/world-map-page.webp'
import daevaSettings from '../assets/projects/daeva-kit/settings-page.webp'
import daevaUpdates from '../assets/projects/daeva-kit/updates-page.webp'
import engineMain from '../assets/projects/engine-optimizer/main-window.webp'
import gradpathAsk from '../assets/projects/gradpath-ai/ask-page.webp'
import gradpathSearch from '../assets/projects/gradpath-ai/search-sources.webp'
import gradpathAnswer from '../assets/projects/gradpath-ai/ask-answer.webp'
import gradpathProgress from '../assets/projects/gradpath-ai/plan-progress.webp'
import gradpathRoadmap from '../assets/projects/gradpath-ai/plan-roadmap.webp'
import gradpathProfile from '../assets/projects/gradpath-ai/profile-page.webp'
import ilvlDashboard from '../assets/projects/ilvl-upgrade-odds/dashboard.webp'
import lolRoc from '../assets/projects/lol-win-predictor/roc-comparison.webp'
import magicResults from '../assets/projects/magic-gamma-classifier/results.webp'
import magicRoc from '../assets/projects/magic-gamma-classifier/roc-comparison.webp'
import matchDetails from '../assets/projects/match-tracker/match-details.webp'
import matchHistory from '../assets/projects/match-tracker/match-history.webp'
import parallelConsole from '../assets/projects/parallel-name-sort/console-output.webp'
import pokedexNotFound from '../assets/projects/pokedex/not-found.webp'
import pokedexResult from '../assets/projects/pokedex/search-result.webp'
import powertrayMain from '../assets/projects/powertray/main-window.webp'
import powertrayPip from '../assets/projects/powertray/pip-window.webp'
import powertrayPipInGame from '../assets/projects/powertray/pip-in-game.webp'
import powertrayTray from '../assets/projects/powertray/tray-menu.webp'
import powertrayGames from '../assets/projects/powertray/games-page.webp'
import powertrayLaunchers from '../assets/projects/powertray/launchers-page.webp'
import powertraySettings from '../assets/projects/powertray/settings-page.webp'
import powertrayUpdates from '../assets/projects/powertray/updates-page.webp'
import videoEditorMain from '../assets/projects/simple-video-editor/main-window.webp'
import steamAdd from '../assets/projects/steam-backlog-manager/add-game.webp'
import steamDetails from '../assets/projects/steam-backlog-manager/game-details.webp'
import steamLibrary from '../assets/projects/steam-backlog-manager/library.webp'
import marketplaceTracker from '../assets/projects/tl-marketplace-trackers/potential-tracker.webp'
import tlStatDefVsCrit from '../assets/projects/tl-stat-calculator/def-vs-crit.webp'

// Mirrors brain/product/CONTENT.md. Update CONTENT.md first, then this file.
// Private repos are listed without repo or release links (see CONTENT.md).

export const projects: Project[] = [
  // Personal projects
  {
    slug: 'gradpath-ai',
    name: 'GradPath AI',
    category: 'personal',
    area: 'ai',
    summary:
      'Adaptive RAG and LangGraph app that turns a job posting and a profile into a cited preparation roadmap for new graduates.',
    overview:
      "An AI career-preparation app for new graduates. Give it a job description and your profile, and it builds an evidence-backed preparation roadmap: the role's requirements, a skills-gap analysis with confidence levels, prioritised learning steps with cited resources, and practice questions. A router sends focused questions through a single retrieval-and-generation pass and multi-step requests through a LangGraph agentic workflow; both share one retrieval service and are measured with a labelled evaluation set.",
    tech: [
      'Python',
      'FastAPI',
      'LangGraph',
      'LangChain',
      'Claude',
      'Qdrant',
      'Next.js',
      'Tailwind CSS',
      'Docker',
    ],
    repoUrl: 'https://github.com/Oralino/gradpath-ai',
    features: [
      'Adaptive RAG: a rules-first router sends a question to a cited answer, or a job posting plus a profile to the full planning workflow, and says "not covered" when the sources do not answer it',
      'LangGraph workflow that reads the posting and profile, searches the knowledge base, compares requirements with the profile and writes a skills gap, a roadmap and interview questions, then checks the plan; it runs in the background with live stage progress',
      'Search over curated sources with Voyage AI embeddings in Qdrant, with no model call, so it works without a key',
      'Bring your own model: your Anthropic API key, or Ollama and llama.cpp running on your own computer through the browser; keys are never stored or logged',
      'Profiles stay in your browser and can be filled from a PDF or DOCX resume',
      'Deployed on free tiers (Vercel, Render, Qdrant Cloud) with GitHub sign-in, rate limits, a nonce-based CSP, and CI that runs tests, builds the image and scans it with Trivy',
    ],
    images: [
      {
        src: gradpathAsk,
        width: 1600,
        height: 1000,
        alt: 'GradPath Ask page in dark mode with a question box, three example questions about PostgreSQL indexes, idempotent endpoints and Next.js components, and job posting and profile options',
        caption:
          'Ask a question, or add a job posting and profile for a full plan',
      },
      {
        src: gradpathSearch,
        width: 1600,
        height: 1000,
        alt: 'Search the sources page showing four passages from the Azure REST API Guidelines for the question "What makes an API endpoint idempotent?"',
        caption: 'Source search with no model call',
      },
      {
        src: gradpathAnswer,
        width: 1100,
        height: 1538,
        alt: 'GradPath answering a question about multicolumn indexes in PostgreSQL with a "From the knowledge base" badge, a bulleted answer per index type and a link to the PostgreSQL docs as its source',
        caption: 'A cited answer from a model running on the same computer',
      },
      {
        src: gradpathProgress,
        width: 1100,
        height: 1137,
        alt: 'Preparing your plan screen with a 2:08 timer and a checklist where the job posting, profile, knowledge base search and comparison steps are done and the roadmap and interview questions steps are running',
        caption: 'A plan run with live stage progress',
      },
      {
        src: gradpathRoadmap,
        width: 1100,
        height: 1558,
        alt: 'Roadmap section estimating about 36 hours, with step 1, REST API design and HTTP semantics, showing why it matters, an objective, an exercise, a done-when check and resource links',
        caption: 'Roadmap steps with exercises and cited resources',
      },
      {
        src: gradpathProfile,
        width: 1600,
        height: 1000,
        alt: 'Your profile page with a note that it is stored only in this browser, a Fill from a resume option, a fictional sample profile and Education and Skills fields',
        caption: 'A profile kept only in the browser (sample data)',
      },
    ],
  },
  {
    slug: 'central',
    name: 'Central',
    category: 'personal',
    summary:
      'Windows desktop app that runs Claude, GPT, Gemini and local models as one team of coding agents, and swaps models in the middle of a chat.',
    overview:
      'A Windows desktop app that brings Claude Code, Codex, Antigravity, API and local models together. Give it a goal and a lead agent splits it into tasks, hands each one to the agent you chose for that kind of work, and has the result reviewed before it is merged. Every worker gets its own copy of the code, so agents never overwrite each other or your files. It uses the logins you already have, and it can be followed and answered from a phone.',
    tech: ['Tauri', 'Rust', 'React', 'TypeScript', 'Tailwind CSS', 'SQLite'],
    repoUrl: 'https://github.com/Oralino/Central-Hub',
    releaseUrl: 'https://github.com/Oralino/Central-Hub/releases/latest',
    featured: true,
    features: [
      'Build jobs: a lead agent plans the work on a live task board, each worker writes in its own git worktree, and the result goes through review, QA and a pull request before it is merged',
      'Swap models in the middle of a chat: the new model gets a short summary or the full history and carries on where the last one stopped',
      'Chats from Claude Code, Codex, Antigravity, APIs and local models (Ollama, Strata) in one sidebar, with changes, files, a terminal and a browser beside the conversation',
      'A roster that sets who leads, writes and reviews, with a model and effort level for each member',
      'Usage page with how much of each plan is used, when it resets and whether you are on pace to run out, plus tokens and API costs by provider, model and chat',
      'Phone version as a home-screen app over your own Tailscale network, with chats, jobs, approvals and the terminal; risky steps ask for a fingerprint or face by default',
      'API keys kept in Windows Credential Manager, and self-updates that check the signature of every update',
    ],
    images: [
      {
        src: centralJob,
        width: 2000,
        height: 1120,
        alt: 'A finished build job in Central: Merged into main, with Review approved, QA and CI passed and pull request #105 merged, and the same job with its four finished tasks on a phone in front',
        caption:
          'A build job that passed review, QA and CI and was merged, on the PC and on a phone',
      },
      {
        src: centralChat,
        width: 1800,
        height: 1075,
        alt: "Central's chat view: projects and their Claude Code, Antigravity, Codex and Hub chats in the sidebar, a Gemini agent reporting the pull request it opened, and a side panel with Overview, Changes, Files, Terminal and Browser",
        caption: 'Chats from every tool in one sidebar',
      },
      {
        src: centralSwitch,
        width: 1880,
        height: 1180,
        alt: 'Left: a chat where Opus reaches its 5-hour limit, a handoff of 897 tokens goes to Gemini Neon and it finishes the work. Right: the model menu with Claude Code, Antigravity and Codex models, effort levels, and Handoff or Full history to carry the chat over',
        caption: 'Swapping models in the middle of a chat',
      },
      {
        src: centralRoster,
        width: 1800,
        height: 744,
        alt: 'Roster page with four members that can help in chats: Gemini Coder, QA and Reviewer, Local light coder and Sonnet Coder, each with a role, model, effort level and the quota left, and a build job lead on Opus',
        caption: 'The roster: who leads, writes and reviews',
      },
      {
        src: centralUsage,
        width: 1800,
        height: 494,
        alt: 'Usage page warning that Codex is close to its limit, with the 5-hour and weekly windows of Claude Code, Antigravity and Codex as bars with the share used and the reset time',
        caption: 'Plan limits and when they reset',
      },
      {
        src: centralPhone,
        width: 1640,
        height: 1070,
        alt: 'Central on a phone, three screens: the chat list by project, a finished build job with four tasks, and the roster',
        caption: 'The phone version: chats, a build job and the roster',
      },
    ],
  },
  {
    slug: 'daeva-kit',
    name: 'Daeva Kit',
    category: 'personal',
    area: 'games',
    summary:
      "Windows toolkit for AION 2 that reads the game's own network traffic for a minimap radar, ping meter, skill cooldowns and pet tracking.",
    overview:
      "A Windows toolkit for AION 2: one tray app with a page per tool. It reads the game client's own network traffic and the screen, then draws click-through overlays over the game: a radar that marks nearby cubes on the minimap with their distance and direction, markers on the world map, a ping meter with lag alerts, skill cooldown and buff icons, and a panel for the pet souls you're farming. It never sends or changes packets, touches the game's memory or automates input.",
    tech: ['Python', 'Scapy', 'Npcap', 'NumPy', 'mss', 'PyQt6', 'PyInstaller'],
    features: [
      "Read-only packet capture with Scapy and Npcap, decoding the game's LZ4-compressed messages; works through ping boosters like ExitLag via loopback capture",
      'Minimap radar for cubes and enemy kisks with distance rings, a line to the nearest cube and toasts; finds the minimap on screen by itself and learns new spawn types from clips you mark in game',
      "Ping meter with the in-game ping, the network round-trip and the last minute's maximum, and lag alerts that say whether a spike came from the PC, the network or the server",
      "Skill cooldown and buff icons you place anywhere over the game, with key capture and snapping into rows; skill names and icons from NC's public character pages",
      "Pet panel with the souls the pet you're farming needs for its next level, and which monsters in view drop pet souls",
      'World map markers with a category filter, and a bar at the minimap with Stop, the ping, the weather from Open-Meteo and a button for the NotMeter DPS meter',
      'Tray app with a setup checklist, Start with Windows, a global Play / Stop hotkey and self-updates checked by size and SHA-256; overlays hidden from screen capture',
    ],
    images: [
      {
        src: daevaHome,
        width: 900,
        height: 640,
        alt: "Daeva Kit's Home page: a sidebar with Radar, Pets, Spells, World map, DPS meter, Ping meter and Weather; Ready to play with Play and Quit buttons; and a checklist with Npcap installed, Administrator yes, minimap set up and the game running",
        caption: 'Home page with the before-playing checklist',
      },
      {
        src: daevaStopBar,
        width: 528,
        height: 67,
        alt: 'The bar at the minimap: a status dot, Stop, DPS, a 38 ms ping, 18°C with a cloudy weather icon, and a move handle',
        caption:
          'The bar at the minimap with the ping and weather (sample data)',
      },
      {
        src: daevaPingAlert,
        width: 433,
        height: 118,
        alt: 'Ping panel showing 1210 ms in red, NET 19 and MAX 1210, with a red alert: ping 1210 server, network 60, freeze 450, 3s ago',
        caption: 'A lag alert in the ping panel (sample data)',
      },
      {
        src: daevaSpellIcons,
        width: 310,
        height: 138,
        alt: 'Skill and buff icons over the game: two buff timers at 24 and 0.7 seconds above five skills on keys 1, 2, Q, E and S+F, three of them cooling down',
        caption: 'Skill cooldown and buff icons (sample data)',
      },
      {
        src: daevaPetsPanel,
        width: 329,
        height: 217,
        alt: 'Pets panel: a Cogni pet, 3 of its monsters in view, 41 of 75 souls with 34 to Lv3, and 4 more pets nearby',
        caption: 'Pets panel with the pet being farmed (sample data)',
      },
      {
        src: daevaRadar,
        width: 900,
        height: 640,
        alt: 'Radar page: the switch for cubes and enemy kisks on the minimap, disc or dots style, distance rings every 25 m, distance labels, the no-position hint and a toast for every new cube',
        caption: 'Radar settings',
      },
      {
        src: daevaSpellsPage,
        width: 900,
        height: 640,
        alt: 'Spells page: the switch for skill cooldown and buff icons, Put back and Unlock buttons for placing them, when to show them (always, in combat or with the bar), only in game, opacity, faded opacity and how long they stay up after a fight',
        caption: 'Spells settings',
      },
      {
        src: daevaPingPage,
        width: 900,
        height: 640,
        alt: 'Ping meter page: the on/off switch, showing it on the Stop bar or in a panel of its own, an alert at 100 ms, a switch for the folded Stop bar and a Put back button for the panel',
        caption: 'Ping meter settings',
      },
      {
        src: daevaPetsPage,
        width: 900,
        height: 640,
        alt: 'Pets page: the switch for the pet soul tracker and an option to hide finished pets from the panel',
        caption: 'Pets settings',
      },
      {
        src: daevaWorldMap,
        width: 900,
        height: 640,
        alt: 'World map page: the switch for resource, boss and other markers on the open world map, opened with M',
        caption: 'World map settings',
      },
      {
        src: daevaWeather,
        width: 900,
        height: 640,
        alt: 'Weather page: the on/off switch, the city with Find my city and Change buttons, Celsius or Fahrenheit, a switch to show it on the folded Stop bar, and credits for Open-Meteo and ipinfo.io',
        caption: 'Weather settings',
      },
      {
        src: daevaSettings,
        width: 900,
        height: 640,
        alt: 'Settings page: Start with Windows, a Play / Stop hotkey, showing on stream and recordings, showing the window on alt-tab, putting the Stop bar back at the minimap and opening the data folder',
        caption: 'General settings',
      },
      {
        src: daevaUpdates,
        width: 900,
        height: 640,
        alt: "Updates page: You're up to date on version 2.0.1, switches to check for updates and install them when the app starts, and a Choose version button",
        caption: 'Updates page',
      },
    ],
  },
  {
    slug: 'powertray',
    name: 'PowerTray',
    category: 'personal',
    summary:
      'Windows tray utility that switches to High Performance while games run and plays any game in a floating picture-in-picture window.',
    overview:
      "A Windows utility that sits in the system tray and switches Windows to the High Performance power plan while the games you choose are running, then back to Balanced when they close. It can also play any game, launcher or open window as a floating picture-in-picture player, like a browser's pop-out video: the game keeps running at full resolution on an invisible virtual monitor while a small always-on-top window shows it live and passes your mouse and keyboard through.",
    tech: ['Python', 'PyQt6', 'pywin32', 'psutil', 'PyInstaller'],
    featured: true,
    features: [
      'Watches the configured game processes with psutil and switches power plans through Windows powercfg',
      'Picture-in-picture for any game, launcher or open window: a live DWM thumbnail of the game, which runs on a virtual monitor from the bundled Virtual Display Driver',
      'Click into the PiP to play: the mouse and keyboard go to the game, and holding Alt gives the cursor back',
      "Switches a fullscreen game to windowed for the PiP and back afterwards, and remembers each program's PiP size",
      'Sidebar window with Home, Games, Launchers, Open windows, Updates and Settings pages; drag in .exe files or shortcuts, which keep their launch arguments',
      "Tray menu with the games' extracted icons, Launch in PiP and Steam Library, plus self-updates checked by size and SHA-256",
    ],
    images: [
      {
        src: powertrayMain,
        width: 1120,
        height: 765,
        alt: "PowerTray's Home page: a sidebar with Home, Games, Launchers, Open windows, Updates and Settings; the Balanced power plan with no game running; AION2 as the last played game with Launch and Launch PiP buttons; and a PiP checklist with the Virtual Display Driver installed and the virtual monitor on at 3440x1440",
        caption:
          'Home page with the last played game, power plans and PiP checklist',
      },
      {
        src: powertrayPip,
        width: 2000,
        height: 815,
        alt: "PowerTray's window on the left showing High Performance while Wuthering Waves plays in a floating picture-in-picture window at the bottom right, both in front of a white canvas",
        caption:
          'A game playing in the picture-in-picture window, in front of other windows',
      },
      {
        src: powertrayGames,
        width: 1120,
        height: 765,
        alt: 'Games page with seven games, among them StarRail, Deadlock, Palworld, Zenless Zone Zero, AION2 and Wuthering Waves, each with Launch, PiP and more buttons, and an Add game button that also takes dropped .exe or .lnk files',
        caption: 'Games that switch to High Performance while they run',
      },
      {
        src: powertrayLaunchers,
        width: 1120,
        height: 765,
        alt: 'Launchers page with HoYoPlay, Wuthering Waves, Black Desert, Deadlock Mod Manager and NIKKE launchers, each with Launch and PiP buttons',
        caption: 'Launchers start without switching the power plan',
      },
      {
        src: powertrayTray,
        width: 450,
        height: 794,
        alt: 'Tray menu listing games and launchers with their icons, then Launch in PiP and PiP a running window submenus, Steam Library, Show Window and Exit',
        caption: 'Tray menu with Launch in PiP',
      },
      {
        src: powertraySettings,
        width: 1120,
        height: 765,
        alt: 'Settings page: Run at Windows Startup, Virtual Monitor on Startup, the virtual monitor size matched to the main monitor at 3440x1440, and the PiP minimize button as a taskbar button or collapse',
        caption: 'Settings, including the virtual monitor size',
      },
      {
        src: powertrayUpdates,
        width: 1120,
        height: 765,
        alt: "Updates page: You're up to date on version 1.5.0, with switches to check for updates when PowerTray starts and to install them automatically when no PiP is open",
        caption: 'Updates page',
      },
      {
        src: powertrayPipInGame,
        width: 2000,
        height: 836,
        alt: 'AION 2 running full screen while Honkai: Star Rail plays live in a picture-in-picture window at the bottom right',
        caption:
          'Playing one game while another runs in the picture-in-picture window',
      },
    ],
  },
  {
    slug: 'aion2-crafting-calculator',
    name: 'Aion2 Crafting Calculator',
    category: 'personal',
    area: 'games',
    summary:
      "Windows desktop app for AION 2 that works out a craft's real cost and profit, reading market prices from the screen.",
    overview:
      "A Windows desktop app for AION 2 that works out what a craft really costs and whether it's worth doing. Pick a recipe and it lays out the whole combo chain tier by tier, using your in-game success chance and the 25% combo chance to work out how many crafts each tier needs. Press F10 on the in-game market and it reads the listed prices straight from the screen, then shows the total cost and the profit after the 10% market tax.",
    tech: [
      'Python',
      'PySide6',
      'RapidOCR',
      'NumPy',
      'SQLite',
      'PyInstaller',
      'pytest',
    ],
    repoUrl: 'https://github.com/Oralino/aion2-crafting-calculator',
    releaseUrl:
      'https://github.com/Oralino/aion2-crafting-calculator/releases/latest',
    features: [
      'Every craftable weapon, armour and accessory recipe with its full combo chain, with search that matches words in any order',
      'Crafts, successes and combos per tier from your success chance and the 25% combo chance, counting that failed crafts use up the item from the tier below',
      'Total cost, the value lost to failed and non-combo crafts, and profit after the 10% market tax, including the chance of the Splendent version at the top tier',
      "F10 market capture: OCR with RapidOCR and digit template matching reads each listed item's lowest price, and skips anything it can't read clearly instead of guessing",
      'Planned crafts per tier and already-bought Splendent pieces adjust the tiers below them',
      'Prices stored locally in SQLite; packaged as a Windows .exe with PyInstaller',
    ],
    images: [
      {
        src: aion2Calculator,
        width: 1716,
        height: 1437,
        alt: 'Star Dragon Lord Bow open in the calculator: four tiers from Asvata Bow to Star Dragon Lord Bow, each with its materials, OCR-captured prices, tier cost and lost value, and a summary showing a total cost of 47,439,246 Kinah',
        caption:
          'Four-tier combo chain for Star Dragon Lord Bow with captured market prices',
      },
    ],
  },
  {
    slug: 'clipper-for-youtube',
    name: 'Clipper for YouTube',
    category: 'personal',
    summary:
      'Firefox and Chrome extension that clips part of a YouTube video and saves it as an MP4.',
    overview:
      "A browser extension for Firefox and Chrome that clips part of a YouTube video and saves it as an MP4 to share. It adds a Clip button to the YouTube player and to Shorts: set a start and end on a trim bar, preview the clip, pick a quality up to 4K and save it. The clip is copied from YouTube's own data instead of being recorded, so it usually takes seconds and keeps YouTube's quality. Everything happens in the browser, with no accounts or servers.",
    tech: [
      'TypeScript',
      'React',
      'WXT',
      'Mediabunny',
      'WebCodecs',
      'WebGL',
      'Vitest',
    ],
    repoUrl: 'https://github.com/Oralino/youtube-clipper',
    releaseUrl: 'https://github.com/Oralino/youtube-clipper/releases/latest',
    store: {
      label: 'Firefox Add-ons',
      url: 'https://addons.mozilla.org/en-US/firefox/addon/clipper-for-youtube/',
    },
    featured: true,
    features: [
      'A Clip button in the YouTube player controls, and beside Shorts next to Share',
      'A trim bar for the start and end, which can also be typed or taken from the current playback position',
      "A preview inside the panel with its own position and volume sliders, while the video you're watching plays on",
      "Saves at the quality you pick, up to 4K, by copying YouTube's own data; if that isn't possible, it records the clip in real time instead",
      'Starts exactly at the chosen time: for H.264 and VP9, only the frames up to the next keyframe are encoded again with WebCodecs, and the rest stays an exact copy',
      'Optional upscaling and sharpening with WebGL 2, to at most 4K',
      'Firefox and Chrome builds from one Manifest V3 codebase, with no data collection; unit-tested with Vitest',
    ],
    images: [
      {
        src: clipperCreate,
        width: 1280,
        height: 800,
        alt: 'The Create clip panel: a preview of the clip with position and volume sliders, a trim bar from 3:09 to 3:24, rows for Quality, Upscale and File name, and a Save video button',
        caption: 'Setting the start and end of a clip and previewing it',
      },
      {
        src: clipperButton,
        width: 1280,
        height: 800,
        alt: "The Clip button, circled, in YouTube's player controls",
        caption: 'The Clip button in the YouTube player',
      },
      {
        src: clipperQuality,
        width: 1280,
        height: 800,
        alt: 'The Quality page of the panel, with Same as player (1080p60) picked and every size from 2160p60 to 144p',
        caption: 'Picking the quality, up to 4K',
      },
      {
        src: clipperUpscale,
        width: 1280,
        height: 800,
        alt: 'The panel while a clip is upscaled to 2160p, at 56 percent, with a Stop saving button',
        caption: 'Upscaling a clip',
      },
      {
        src: clipperAddonsCard,
        width: 828,
        height: 72,
        alt: "Clipper for YouTube in Firefox's add-ons manager, switched on",
        caption: "Installed in Firefox's add-ons manager",
      },
    ],
    imageCredit: {
      title: 'True 4K HDR: Paint That Pours Itself, Shot in Macro',
      url: 'https://www.youtube.com/watch?v=ZGWZAU4VAFs',
      author: 'Ariel Grausbard',
      license: 'CC BY 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
    },
  },
  {
    slug: 'agent-progress-mod',
    name: 'Agent Progress Mod',
    category: 'personal',
    area: 'utilities',
    summary:
      'Claude Code mod that shows a progress band and a team panel while the main session delegates work to subagents.',
    overview:
      'A Claude Code mod (team-progress) that shows what a session and its subagents are doing while the main session plans a task and delegates parts of it. A band above the prompt shows the current task and its progress, and a team panel lists every subagent with its model, steps, tokens, estimated cost and time. It installs with one command and needs no setup.',
    tech: ['TypeScript', 'JSX', 'Claude Code plugins'],
    repoUrl: 'https://github.com/Oralino/agent-progress-mod',
    features: [
      'Progress band above the prompt: the task title, its tier if the session sizes tasks, the phase (Triage, Plan, Build, Review, QA, Commit), a progress bar and tasks done out of planned',
      "Team panel (/team or the band's Team button) with the running, finished and planned subagents of the current task, plus the main session's own tokens and cost; it opens by itself once per task when work is first delegated",
      "Two reporting tools: progress for the main session and step for subagents; the mod adds the instructions to the system prompt and to each subagent's brief, so nobody has to configure it",
      "Model, tokens, cost and time come from Claude Code's own events, so every subagent shows up even if it reports nothing; costs are estimates from a built-in price table",
      'Works with any agent type, built-in, custom or from a plugin; each type gets its own color that it keeps across runs and sessions',
      'Reports ride along with another tool call instead of taking a turn of their own, to keep the token cost low; a failure inside the mod never blocks an agent or tool call',
    ],
    images: [
      {
        src: agentPanel,
        width: 714,
        height: 320,
        alt: 'The Team panel for a Hard task in Review: the lead on Opus with its tokens and cost, and two running agents, a code-reviewer on Sonnet and a qa-checker on Haiku at 3 of 5 steps, each with tokens, cost and time',
        caption: 'The team panel while two agents run',
      },
      {
        src: agentBand,
        width: 962,
        height: 56,
        alt: 'The progress band above the prompt: task title, Hard tier, a half-filled progress bar, Review 2/4, 50%, a Team ×2 button and a close button',
        caption: 'The progress band above the prompt',
      },
      {
        src: agentColors,
        width: 713,
        height: 560,
        alt: 'The Team panel with four finished agents: two Plan runs in the same yellow, general-purpose in cyan and claude-code-guide in green',
        caption: 'Each agent type keeps its own color across runs',
      },
    ],
  },
  {
    slug: 'tl-stat-calculator',
    name: 'TL Stat Calculator',
    category: 'personal',
    area: 'games',
    summary:
      'Desktop app for Throne & Liberty combat formulas, hidden stat thresholds and gear trade-offs.',
    overview:
      "A desktop calculator for Throne and Liberty's combat formulas. Each tab covers one mechanic, such as evasion, critical hits, heavy attacks, skill damage or crowd control, and turns your stats and the enemy's into an actual percentage chance or damage number. A trade-off tab compares two gear loadouts to show which one saves more HP against critical hits.",
    tech: ['Python', 'Tkinter'],
    repoUrl: 'https://github.com/Oralino/TL-Stat-Calculator',
    releaseUrl: 'https://github.com/Oralino/TL-Stat-Calculator/releases/latest',
    features: [
      "Evasion, critical hit and heavy attack chance from your stats against the enemy's",
      'Final critical and heavy damage after boosts and resistances',
      'Net skill damage modifier from Skill Damage Boost against Skill Damage Resistance',
      'Defense changes shown as actual incoming damage reduction',
      'Option A vs Option B loadout comparison against incoming critical hits',
      'Status effect and crowd control hit and miss probabilities',
    ],
    images: [
      {
        src: tlStatDefVsCrit,
        width: 1042,
        height: 579,
        alt: 'Def vs Crit Res tab comparing two loadouts: 3000 Defense with 20% Crit Res takes 5000.0, 2400 Defense with 35% Crit Res takes 5010.9, verdict Option A saves 10.9 more HP',
        caption: 'Comparing two gear loadouts against a critical hit',
      },
    ],
  },
  {
    slug: 'simple-video-editor',
    name: 'Simple Video Editor',
    category: 'personal',
    area: 'utilities',
    summary:
      'Video trimming and audio mixing tool with drag-and-drop, hardware-accelerated encoding and dual-track volume controls.',
    overview:
      'A desktop tool for trimming clips and mixing their audio without opening a full editor. It previews video with VLC, exports through FFmpeg, and can fetch a video straight from a YouTube URL. Game and mic audio are balanced separately, and exports either copy the video stream as is or re-encode it on the GPU.',
    tech: ['Python', 'CustomTkinter', 'FFmpeg', 'VLC'],
    repoUrl: 'https://github.com/Oralino/SimpleVideoEditor',
    releaseUrl: 'https://github.com/Oralino/SimpleVideoEditor/releases/latest',
    features: [
      'Video trimming with timeline preview and resolution scaling',
      'Asynchronous processing with encoding progress tracking and cancellation cleanup',
      'Multi-track audio mixing and stream passthrough',
      'Hardware-accelerated encoding through NVIDIA NVENC, AMD AMF and Intel QSV',
      'Drag-and-drop video loading and YouTube fetching through yt-dlp',
      'Configurable export settings and dependency validation for VLC and FFmpeg',
    ],
    images: [
      {
        src: videoEditorMain,
        width: 1497,
        height: 1156,
        alt: 'Video editor window: video preview with start and end trim controls, YouTube URL field, audio volume sliders, resolution and NVENC encoder dropdowns, and export settings',
        caption: 'Trim, mix and export from one window',
      },
    ],
  },
  {
    slug: 'ilvl-upgrade-odds',
    name: 'iLvl Upgrade Odds',
    category: 'personal',
    area: 'games',
    summary:
      "Desktop app showing the upgrade and failure chance for one attempt at raising an item's level.",
    overview:
      'A desktop app that shows the odds of a single item-level upgrade attempt. Pick an item type and current item level to see the chance of upgrading, the chance of failing, and the odds of every possible jump up to +5 levels. The odds come from a public Google Sheet; the app ships with a built-in copy and can update from the sheet.',
    tech: ['Python', 'Tkinter', 'PyInstaller'],
    repoUrl: 'https://github.com/Oralino/iLvl-Upgrade-Odds',
    releaseUrl: 'https://github.com/Oralino/iLvl-Upgrade-Odds/releases/latest',
    features: [
      'Upgrade and failure chance for one attempt; an attempt never lowers the item level',
      'Odds of every outcome, from staying at the same level to +5 levels',
      'Averages: levels gained per attempt, attempts per +1 iLvl and attempts until any upgrade',
      'Weapon, armor and accessory odds side by side',
      'Failure-chance chart across iLvl 51–90; click the chart to jump to a level',
      'Updates from the source Google Sheet, with a built-in copy for offline use',
    ],
    images: [
      {
        src: ilvlDashboard,
        width: 927,
        height: 1204,
        alt: 'iLvl Upgrade Odds dashboard for an accessory at iLvl 85: 42.08% upgrade chance, 57.92% failure chance, every possible result, other item types and a failure-chance chart by item level',
        caption: 'Accessory at iLvl 85, with the failure curve across levels',
      },
    ],
  },
  {
    slug: 'tl-marketplace-trackers',
    name: 'TL Marketplace Trackers',
    category: 'personal',
    area: 'games',
    summary: 'Python scrapers for the Throne & Liberty marketplace.',
    overview:
      'Python experiments for reading Throne and Liberty marketplace prices without logging into the game. Playwright loads the tracker sites in a browser and captures their JSON responses; two PyQt6 desktop apps show the prices in a filterable table, and a FastAPI version serves the same data as an API for a Node.js front end.',
    tech: ['Python', 'Playwright', 'FastAPI', 'PyQt6'],
    repoUrl: 'https://github.com/Oralino/ThroneAndLibertyMarketPlaceTrackers',
    features: [
      "Captures JSON from the sites' network responses with Playwright instead of parsing HTML",
      'Finds the main dataset by searching the nested JSON for its largest list',
      'PyQt6 desktop tables with live refresh and filtering',
      'FastAPI endpoint backed by a background scrape loop',
    ],
    images: [
      {
        src: marketplaceTracker,
        width: 1238,
        height: 785,
        alt: 'Potential Tracker window: searchable table of potential items with kind, listed status, floor price and listing count',
        caption: 'Potential Tracker with live prices',
      },
    ],
  },
  {
    slug: 'tnl-api-scrapper',
    name: 'TNL API Scrapper',
    category: 'personal',
    area: 'games',
    summary: 'Node.js scraper for Throne & Liberty data.',
    overview:
      "A Node.js service that keeps an up-to-date copy of Throne and Liberty potential-item prices and serves it as JSON. Playwright opens the tracker site with a saved browser session and captures the site's own API response; Express serves the cleaned-up data, refreshed every five minutes.",
    tech: ['Node.js', 'Express', 'Playwright'],
    repoUrl: 'https://github.com/Oralino/TNL-API-Scrapper',
    features: [
      'First run opens a visible browser to log in; later runs reuse the saved session headlessly',
      "Captures the site's API response instead of scraping the page",
      "Keeps only each item's name, kind, listing counts and floor price",
      'Refreshes in the background every 5 minutes, with a pending status until the first scrape finishes',
    ],
  },

  // Coursework (McMaster University)
  {
    slug: 'ai-game-recommender',
    name: 'AI Game Recommender',
    category: 'coursework',
    course: '4AI3',
    summary:
      'Hybrid Steam game recommender combining content-based, sentence-embedding and collaborative models, with Steam library import.',
    overview:
      'A desktop app that recommends Steam games based on the games you already play. It blends content-based matching on game metadata, semantic matching with sentence embeddings, and collaborative filtering on player playtime, and shows how much each model contributed to every suggestion.',
    tech: [
      'Python',
      'scikit-learn',
      'sentence-transformers',
      'pandas',
      'CustomTkinter',
      'Steam Web API',
    ],
    repoUrl: 'https://github.com/Oralino/4AI3-GameRecommender',
    images: [
      {
        src: aiBreakdown,
        width: 1600,
        height: 1067,
        alt: 'Bar chart of the recommendation breakdown for RIFT: cluster and collaborative match 100%, semantic match 66.5%, content match 62.1%',
        caption: 'Why one game was recommended, per model',
      },
      {
        src: aiWeights,
        width: 1200,
        height: 1200,
        alt: 'Pie chart of the hybrid model weights: semantic match 35%, content match 30%, collaborative match 25%, cluster boost 10%',
        caption: 'Fixed contribution weights of the hybrid model',
      },
    ],
    features: [
      'Search games with autocomplete, or import a library from Steam by SteamID64',
      'Content-based model on game metadata (TF-IDF)',
      'Semantic model using all-MiniLM-L6-v2 sentence embeddings',
      'Collaborative filtering on user playtime data',
      "Per-game breakdown of each model's contribution",
      'CustomTkinter dark-mode interface with game cards',
    ],
  },
  {
    slug: 'magic-gamma-classifier',
    name: 'MAGIC Gamma Classifier',
    category: 'coursework',
    course: '4DA3',
    summary:
      "Fisher's Linear Discriminant vs Random Forest on the UCI MAGIC Gamma Telescope dataset, with confusion matrices and ROC/AUC.",
    overview:
      "Classifies events from the UCI MAGIC Gamma Telescope dataset as gamma-ray signal or hadron background, comparing Fisher's Linear Discriminant with a Random Forest. The Random Forest reached 87.8% accuracy (AUC 0.93) against 78.7% (AUC 0.84), at the cost of a much longer training time.",
    tech: ['Python', 'scikit-learn', 'pandas', 'matplotlib', 'seaborn'],
    repoUrl: 'https://github.com/Oralino/4DA3-MAGIC-Gamma-Classifier',
    images: [
      {
        src: magicRoc,
        width: 800,
        height: 600,
        alt: 'ROC curves: Random Forest AUC 0.93 vs Fisher Linear Discriminant AUC 0.84',
        caption: 'ROC comparison',
      },
      {
        src: magicResults,
        width: 549,
        height: 370,
        alt: 'Console output: Fisher Linear Discriminant accuracy 0.7868, Random Forest accuracy 0.8780, with training times and confusion matrices',
        caption: 'Accuracy, timing and confusion matrices for both models',
      },
    ],
    features: [
      'Standardizes the 10 image features with a 75/25 train/test split',
      'Trains Fisher Linear Discriminant Analysis and Random Forest classifiers',
      'Reports accuracy, training and testing time, and confusion matrices',
      'ROC curve and AUC comparison',
    ],
  },
  {
    slug: 'lol-win-predictor',
    name: 'LoL Win Predictor',
    category: 'coursework',
    course: '4DM3',
    summary:
      'kNN, logistic regression and AdaBoost implemented from scratch to predict ranked League of Legends matches from 10-minute stats.',
    overview:
      'Predicts whether the blue team wins a high-Diamond ranked League of Legends match using only stats from the first 10 minutes. k-nearest neighbours, logistic regression and AdaBoost are implemented from scratch and compared on accuracy, speed and cross-validation; kNN and logistic regression both reach an AUC of 0.80.',
    tech: ['Python', 'NumPy', 'matplotlib'],
    repoUrl: 'https://github.com/Oralino/4DM3-LoL-Win-Predictor',
    images: [
      {
        src: lolRoc,
        width: 800,
        height: 600,
        alt: 'ROC curves for match outcome prediction: kNN AUC 0.80, logistic regression AUC 0.80, AdaBoost AUC 0.73',
        caption: 'ROC comparison of the three from-scratch models',
      },
    ],
    features: [
      'kNN, logistic regression and AdaBoost written by hand with NumPy',
      'Feature normalization and cross-validation',
      'Accuracy and training/testing time comparison',
      'Confusion matrices and a ROC curve comparison',
    ],
  },
  {
    slug: 'parallel-name-sort',
    name: 'Parallel Name Sort',
    category: 'coursework',
    course: '4CC3',
    summary:
      'Depth-limited parallel quicksort of 100,000 names using Parallel.Invoke.',
    overview:
      'A C# console app that sorts 100,000 names by last name, then first name. The quicksort runs its recursive partitions in parallel with Parallel.Invoke up to a depth based on the CPU core count, then falls back to sequential sorting, and times the run with Stopwatch.',
    tech: ['C#', '.NET', 'Task Parallel Library'],
    repoUrl: 'https://github.com/Oralino/4CC3-Parallel-Name-Sort',
    images: [
      {
        src: parallelConsole,
        width: 650,
        height: 439,
        alt: 'Console output: 99,929 names read, 16 cores with a maximum parallel depth of 8, sorted in 18 milliseconds, then the first 10 sorted names',
        caption: 'Sorting 99,929 names in 18 ms on 16 cores',
      },
    ],
  },
  {
    slug: 'engine-optimizer',
    name: 'Engine Optimizer',
    category: 'coursework',
    course: '4SA3',
    summary:
      'MVC desktop app for editing game Engine.ini tweaks per GPU, using an object-pooled MongoDB connection, Google Maps Places lookup and Strategy-pattern JSON/INI export.',
    overview:
      'A Tkinter desktop app for keeping game Engine.ini tweaks organized by game and GPU. It is structured as MVC, stores profiles in MongoDB through an Object Pool that reuses connections, and uses the Strategy pattern to export a profile as JSON or raw INI.',
    tech: ['Python', 'Tkinter', 'MongoDB', 'Google Maps API'],
    repoUrl: 'https://github.com/Oralino/4SA3-Project1',
    features: [
      'Save, load and delete a profile per game with its GPU and Engine.ini tweaks',
      'Import and export .ini files, with an expanded editor for long configs',
      'MongoDB storage through an Object Pool that reuses client connections',
      'Strategy-pattern exporters for JSON and raw INI',
      'Google Maps Places search for nearby PC shops',
    ],
    images: [
      {
        src: engineMain,
        width: 602,
        height: 719,
        alt: 'Engine Optimizer window with a Palworld profile for an RTX 4070, Engine.ini tweaks, file and profile buttons, and a list of saved profiles',
        caption: 'Editor with a sample profile loaded',
      },
    ],
  },
  {
    slug: 'steam-backlog-manager',
    name: 'Steam Backlog Manager',
    category: 'coursework',
    course: '4WP3',
    summary: 'Server-rendered CRUD app for tracking a game backlog.',
    overview:
      "A server-rendered web app for tracking a game backlog: what you're playing, what you've finished and what's next. Express handles the routes, SQLite stores each game's status, playtime and rating, and Mustache templates render the pages with Bootstrap.",
    tech: ['Node.js', 'Express', 'Mustache', 'SQLite', 'Bootstrap'],
    repoUrl: 'https://github.com/Oralino/4WP3-Project1',
    images: [
      {
        src: steamLibrary,
        width: 1440,
        height: 900,
        alt: 'Game library page: cards for each game with status, playtime and rating, sort buttons for title, rating and playtime, and Details, Edit and Delete actions',
        caption: 'Library view with sorting',
      },
      {
        src: steamDetails,
        width: 640,
        height: 357,
        alt: 'Details page for Throne and Liberty: status In Progress, 45.5 hours played, rating 8 out of 10, date added',
        caption: 'Game details',
      },
      {
        src: steamAdd,
        width: 640,
        height: 566,
        alt: 'Add a New Game form with title, playtime, status and rating fields',
        caption: 'Adding a game',
      },
    ],
    features: [
      'Add, view, edit and delete games with their status, playtime and personal rating',
      'Sort the library by title, rating or playtime',
      'MVC structure: Express routes, SQLite model and Mustache views in separate modules',
      'Backend validation with the form re-rendered showing the error',
    ],
  },
  {
    slug: 'match-tracker',
    name: 'Match Tracker',
    category: 'coursework',
    course: '4WP3',
    summary:
      'REST API with a React Native client for logging game matches (character, kills, KDA).',
    overview:
      'A mobile and web app for logging game matches, with a React Native (Expo) client and an Express and SQLite REST API. Matches are grouped into collapsible folders by game, and each one records the character played, kills and KDA.',
    tech: ['React Native', 'Expo', 'Express', 'SQLite'],
    repoUrl: 'https://github.com/Oralino/4WP3-Project2',
    features: [
      'Collapsible folders that group match history by game',
      'Create, view, edit and delete matches through the REST API',
      'Native alert dialogs on iOS and Android, browser confirmations on the web, chosen with Platform.OS',
      "Clear one game's matches with parallel Promise.all requests, or wipe all data",
      'Input validation on the client and parameterized SQL queries on the server',
    ],
    images: [
      {
        src: matchHistory,
        width: 517,
        height: 1142,
        alt: 'Match History screen with a collapsible League of Legends folder and buttons to log a new match or clear all data',
        caption: 'Match history grouped by game',
      },
      {
        src: matchDetails,
        width: 507,
        height: 1142,
        alt: 'Match Details form with game title, character played, kills and KDA ratio fields',
        caption: 'Logging a match',
      },
    ],
  },
  {
    slug: 'pokedex',
    name: 'Pokédex',
    category: 'coursework',
    course: '4WP3',
    summary:
      'Express server and frontend that fetches and displays Pokémon data.',
    overview:
      'A small Express app that looks up any Pokémon through PokéAPI. The front end sends the search to the server, which returns the sprite, height and weight, plus the Pokédex entry and wild encounter locations when those options are ticked.',
    tech: ['Node.js', 'Express', 'axios'],
    repoUrl: 'https://github.com/Oralino/4WP3-Assignment2',
    features: [
      'Express route that calls PokéAPI with axios',
      'Optional species lookup for the first English Pokédex entry',
      'Optional encounter lookup for up to three wild locations',
      "Clear error message when a Pokémon doesn't exist",
    ],
    images: [
      {
        src: pokedexResult,
        width: 660,
        height: 940,
        alt: 'Pokémon Explorer showing Charizard (#6) with its sprite, height, weight, Pokédex entry and three encounter locations',
        caption: 'Search with species and location data',
      },
      {
        src: pokedexNotFound,
        width: 660,
        height: 554,
        alt: 'Pokémon Explorer showing "Pokemon not found! Check your spelling." for an invalid name',
        caption: 'Error message for an unknown Pokémon',
      },
    ],
  },
]
