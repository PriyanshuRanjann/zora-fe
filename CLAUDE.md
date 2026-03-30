# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Zora Media is a static marketing/agency website — a single-page app with no build tools, bundler, or package manager. It consists of one HTML file, one CSS file, one JS file, and a logo asset.

## Development

No build step. Open `index.html` directly in a browser or serve it with any static file server:

```bash
python3 -m http.server 8000
# or
npx serve .
```

## Architecture

- **`index.html`** — All page content lives here as multiple `<div class="page">` sections (home, about, portfolio, services, contact). Navigation swaps which `.page` div is `.active` — there is no actual routing or separate HTML files.
- **`css/styles.css`** — All styles in one file. Uses CSS custom properties defined in `:root` for the color palette (`--plum`, `--lime`, `--bg`, etc.) and font families (`--disp`, `--serif`, `--body`).
- **`js/main.js`** — Client-side JS: page router (`showPage()`), custom cursor animation, scroll-triggered reveal animations, and nav sticky behavior. No frameworks or libraries.
- **`assets/`** — Static assets (logo).

## Key Patterns

- **SPA-style navigation**: `showPage(id)` hides/shows `.page` divs and updates nav active state. All navigation uses `onclick` handlers that call `showPage()`.
- **Custom cursor**: Two elements (`#cur-dot`, `#cur-ring`) follow the mouse with a trailing ring effect. Body class `hovering` triggers hover state on interactive elements.
- **Scroll reveals**: Elements with class `.r` get class `.on` added when they scroll into view (via `checkReveals()`).
- **Dark sections**: Some sections use dark backgrounds; the body gets class `on-dark` to adjust cursor colors.
- **External fonts**: Syne (display), Instrument Serif (serif accents), DM Sans (body) loaded from Google Fonts.
