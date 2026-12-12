# Project memory

## Product intent & audience

- Static café website ("LÉ VANTAGE") — informational/marketing site, no build-heavy framework.
- Originally lived in a `Le Vantage/` subfolder; site files have since been moved to the repo root (standard Vite layout).

## Brand personality & voice

- Café brand identity; no other voice details inferred yet.

## Visual design & UX direction

- Multi-page static site with photos and scripts; root `index.html` serves as the entry point.

## Decisions, constraints & rationale

- Root `package.json` added with Vite dependency, `dev` script, and host mode so Bolt's preview auto-detects and launches the server.
- `serve.json` retained so `npx serve .` also works.
- Platform restriction: dev server / long-running commands are permanently blocked, even in background mode — user-facing requests to "start the server" should be handled by verifying the Vite setup (build passes, dev script present) and letting the preview launch on Bolt's side.
- Verify changes via builds/installs, not by running the dev server directly.

## Open questions & assumptions

- Assumption: root `index.html` is the intended landing page after the move from the subfolder.
- Not yet known: full page structure, styling approach, or whether a build pipeline is wanted for the site itself.