# LÉ VANTAGE Café Bar — Website

A static, dependency-free website. No build step, no backend, no
database, no accounts required to run or edit it.

## Project structure

```
index.html              Page markup only
assets/css/style.css    All styling
assets/js/data.js       Editable content: business info, menu, amenities
assets/js/main.js       Page behavior (intro, nav, menu tabs, gallery lightbox, etc.)
assets/*.jpg/.png/.mp4  Photography, logo, and video assets
_headers                Security headers (Netlify / Cloudflare Pages)
robots.txt              Basic crawler policy
```

## Making everyday edits

**You will almost never need to touch `main.js` or `style.css`.**

- **Phone number, address, Google Maps link:** edit the `CONFIG` object
  at the top of `assets/js/data.js`, *and* update the matching values in
  the Visit section of `index.html` (the Directions/Call buttons are
  hardcoded there on purpose, so they keep working even if JavaScript
  fails to load — see comment above the Visit section in `index.html`).
- **Menu items, categories, prices:** edit the `MENU` array in
  `assets/js/data.js`. Each category is `{ id, label, photo, alt, items }`;
  each item is `{ n: name, note: optional description, p: price }`.
  Add or remove categories/items freely — the tabs and layout update
  automatically.
- **Amenities ticker / "The Experience" grid:** edit the `AMENITIES`
  and `EXPERIENCE` arrays in the same file.
- **Photos:** swap files in `assets/`, keeping the same filename, or
  add a new file and update the relevant `src`/`photo` reference.

## Deployment (static hosting — no server required)

Any static host works since everything is relative paths and plain
files. Three good free options:

### GitHub Pages
1. Push this folder to a GitHub repository.
2. Repo Settings → Pages → set source to your main branch (root).
3. Note: GitHub Pages does **not** support the `_headers` file or
   custom HTTP response headers. The site will still work correctly,
   but the extra security headers described below won't be applied.
   Use Netlify or Cloudflare Pages if those matter for your use case.

### Netlify
1. Drag-and-drop this folder into Netlify, or connect the repo.
2. No build command needed — publish directory is the project root.
3. `_headers` is picked up automatically.

### Cloudflare Pages
1. Connect the repo, or upload the folder directly.
2. No build command needed — output directory is the project root.
3. `_headers` is picked up automatically.

All asset references use relative paths (`assets/...`, no leading
slash), so the site works correctly whether it's served from a domain
root or a sub-path (e.g. `username.github.io/repo-name/`).

## Security notes (realistic scope for a static site)

- No API keys, secrets, tokens, or credentials are used or stored
  anywhere in this project. The Google Maps "Directions" link uses
  Google's key-free URL scheme (`google.com/maps/dir/?api=1&destination=...`),
  not the Maps JavaScript/Places API.
- No third-party scripts are loaded except Google Fonts (fonts +
  stylesheet only — no tracking).
- All external links use `rel="noopener noreferrer"`.
- A `Content-Security-Policy` is set both as a `<meta>` tag (works on
  any host, including GitHub Pages) and as a real HTTP header via
  `_headers` (Netlify/Cloudflare Pages only — HTTP headers are
  stronger than the meta-tag equivalent, e.g. `frame-ancestors` only
  takes effect as a header).
- `_headers` also sets `X-Frame-Options: DENY` (clickjacking),
  `X-Content-Type-Options: nosniff` (MIME-sniffing), and a restrictive
  `Permissions-Policy`.
- There is no dynamic HTML built from visitor input anywhere in this
  codebase — the only `innerHTML` usage renders the fixed arrays in
  `data.js`, which are static content the site owner controls, not
  user input.
- This is a static informational site: no login system, no user
  accounts, and no server-side component, so there is no realistic
  attack surface for authentication bypass, SQL injection, etc. Please
  don't add a backend/auth system unless the site's purpose actually
  changes to require one.

No claim of "military-grade" or absolute security is made or implied —
this is a sensible, realistic hardening pass for a static brochure
site, not a guarantee against all possible threats.

## Privacy & compliance

Current state: **no analytics, no tracking, no cookies, no forms, no
personal data collection of any kind.** The only browser storage used
is a single first-party `sessionStorage` flag (`lv_intro_seen`) that
skips the intro animation on repeat visits within the same tab
session — it holds no personal data and isn't shared anywhere.

**If a contact form, newsletter signup, reservation system, or
analytics tool is added in the future:**
- A privacy notice describing what's collected and why will be needed.
- Consent (e.g. a cookie banner) will likely be required depending on
  what's added and which regions your visitors are in.
- Any submitted data must be validated and sanitized server-side, not
  just in the browser.
- Collect the minimum data necessary for the feature to work.
- Do not state or imply legal compliance (e.g. "GDPR compliant") until
  it has actually been reviewed — this document does not make that
  claim, and neither should the live site, until it's true.
