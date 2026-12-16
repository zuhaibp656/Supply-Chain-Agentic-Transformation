# Supply Chain Agentic Transformation — Frontend Architecture

The portal is organized into a clean, zero-build-step modular structure so every file is easy to locate, edit, share, and cache independently. It works identically across:

- **GitHub Pages** (`docs/`)
- **Cloud Run / Enterprise Twin Studio** (`/base` and `/t/<slug>`, with automatic `<base href="/" />` injection)
- **Local offline opening** (`index.html` via standard ordered `<link>` and `<script>` tags — no bundler or `type="module"` CORS errors)

## Directory Structure

```text
index.html                     # Slim semantic HTML shell (~548 lines, 36 KB) + ordered asset tags

css/                           # Ordered to preserve exact CSS cascade specificity
├── variables.css              # Design tokens, dark/light :root variables, typography
├── base.css                   # Readability, core animations, top navbar, page isolation
├── home.css                   # Scrollable hero landing & CSCO org chart
├── pages.css                  # Persona, Agent, Value Chain, Directory & footer styles
├── periodic-mindmap.css       # Periodic Table & legacy Mind Map base styles
├── light-theme.css            # Google Cloud Light Theme & Persona vs. Agent accents
├── components.css             # Process journeys, flip cards, spec sheets, AI stack & proof
├── twin-studio.css            # Enterprise Twin Studio V2 overlay & stage cascades
├── briefing.css               # Executive Briefing 11-slide deck (#pageBriefing)
├── overlays.css               # Chessboard, Pillar Tree overlay & Gemini journey flow
└── gm3e.css                   # Google Material 3 Expressive (GM3E) UI, Maturity Studio & Mind Map

js/
├── data/                      # Static datasets & metadata (independently browser-cached)
│   ├── departments.js         # 6 canonical pillars (DEPARTMENTS) & UNIVERSAL_AGENT_IDS
│   ├── personas.js            # 60 Supply Chain personas (PERSONAS)
│   ├── agents.js              # 60 AI agents (AGENTS) & compatibility alias getters
│   ├── value-chains.js        # VALUE_CHAINS (F2F/O2D/S2P/P2R) & embedded brand logos
│   ├── icons.js               # Duotone vector SVG icons & supply chain watermarks
│   ├── topologies.js          # Agent topologies, GenArch maps, live GE URLs & consolidation
│   ├── periodic-meta.js       # Periodic Table metadata
│   ├── proof.js               # Official Google Cloud case studies & sub-pillar proof maps
│   ├── glossary.js            # Executive Supply Chain abbreviation guide modal
│   └── embedded-twins-v2.js   # Offline fallback twins (skipped automatically on Cloud Run)
├── core/                      # Shared rendering & navigation engine
│   ├── hero-canvas.js         # 60fps hero tapestry canvas & interactive CAD simulators
│   └── router.js              # Multi-page switcher, history & URL hash routing
├── views/                     # Feature & page view modules
│   ├── home.js                # Org chart, Processes hub, Pillar Tree overlay, nav quick menus
│   ├── persona.js             # Persona page, M3 Journey Canvas & Gemini flow popup
│   ├── agent.js               # Agent page, architecture diagram, 5-step cards & spec sheet
│   ├── value-chain.js         # End-to-end value chain SVG & page renderer
│   ├── directory.js           # Persona & Agent directory + 60x12 workflow chessboard
│   ├── architecture.js        # AI in Supply Chain function board & architecture page
│   ├── periodic-table.js      # Periodic Table of Agents page
│   ├── mind-map.js            # GM3E 3-column Mind Map with live animated SVG flow lines
│   ├── briefing.js            # Executive Briefing 11-slide deck
│   ├── evidence.js            # Official case studies & proof hub
│   ├── twin-studio.js         # Enterprise Twin Studio V2 hydration & live SSE generator
│   └── gm3e.js                # Scroll progress bar, nav pill sync & L0-L5 Maturity Studio
└── app.js                     # Bootstrap orchestrator (DOMContentLoaded, theme & twin init)

scripts/
└── sync_portal_dist.py        # Validates all CSS/JS and syncs to docs/ and zipline_dist/
```

## Cloud Run Optimization

When served via `enterprise_twin/server.py`, the server automatically replaces `<script id="offlineTwinsV2Script" src="js/data/embedded-twins-v2.js"></script>` with an empty inline stub (`const EMBEDDED_TWINS_V2 = {};`) because live twins are hydrated via `window.__INITIAL_TWIN__` and `/api/v1/twins`. All `css/` and `js/` files are served with `Cache-Control: public, max-age=86400, stale-while-revalidate=604800`.

## Workflow: Edit, Validate & Deploy

1. Edit the specific file in `css/`, `js/`, or `index.html` (do not run the legacy `build_site.py`).
2. Validate and sync to GitHub Pages (`docs/`) and Zipline (`zipline_dist/`):
   ```bash
   python3 scripts/sync_portal_dist.py
   ```
3. Commit and push to `origin/main` to update GitHub Pages.
4. When ready for Cloud Run, run `python3 scripts/deploy_enterprise_portal_cloud_run.py --skip-agent-engine`.
