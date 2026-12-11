# Project memory

## Product intent & audience

- Static café website ("LÉ VANTAGE") — informational/marketing site; now lives at project root (moved from `Le Vantage/` subfolder).
- Includes site page, styles, scripts, photos, plus auxiliary files (header rules file, robots.txt, readme).

## Brand personality & voice

- Café brand identity; no further voice details inferred yet.

## Visual design & UX direction

- Multi-page static site with photos and scripts; no redirect page — root serves the café site directly.

## Decisions, constraints & rationale

- Migrated all site files from `Le Vantage/` subfolder to repo root; removed the old subfolder and the temporary root redirect `index.html`.
- `package.json` scripts include `"dev": "vite"` and `"build": "vite build"`; build verified working from the new root layout.
- `serve.json` updated so `npx serve .` serves the site from root.
- Terminal hook blocks long-running dev-server commands — verify via builds/installs, not by running `npm run dev` directly.
- Avoid modifying site content when addressing infra/preview issues.

## Open questions & assumptions

- Not yet known: exact page structure, styling approach, or whether a build pipeline is desired for the site itself.
- Assumption: root layout is the preferred structure going forward (per user request).