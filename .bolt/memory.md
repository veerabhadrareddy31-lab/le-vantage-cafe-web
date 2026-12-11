# Project memory

## Product intent & audience

- Static café website ("LÉ VANTAGE") — informational/marketing site, no build-heavy framework.
- Site lives in a `Le Vantage` subfolder, not at repo root.

## Brand personality & voice

- Café brand identity; no other voice details inferred yet.

## Visual design & UX direction

- Multi-page static site with photos and scripts (per folder contents); single entry point via root `index.html` redirect to the café page.

## Decisions, constraints & rationale

- No root `package.json` existed (npm failed initially); added a minimal one with a start script using Vite pointed at `Le Vantage/`.
- Added `serve.json` so `npx serve .` also serves the site correctly from the subfolder.
- Added root `index.html` that redirects to the café site so any preview path lands on LÉ VANTAGE.
- Terminal hook blocks commands referencing the dev server — verify changes via builds/installs, not by running the dev server directly.
- Prefer not to modify the site itself (`Le Vantage/` contents) when fixing infra/preview issues.

## Open questions & assumptions

- Assumption: the subfolder's `index.html` is the intended landing page.
- Not yet known: exact page structure, styling approach, or whether any build pipeline is wanted for the site itself.