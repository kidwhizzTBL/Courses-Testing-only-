# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A vanilla HTML/CSS/JavaScript certification portfolio web app. No build tools, no package manager, no framework dependencies — the app runs directly in the browser by opening `index.html`.

## Running Locally

```bash
# Any static file server works, e.g.:
python3 -m http.server 8080
# then open http://localhost:8080
```

There are no build, lint, or test commands. Open `index.html` directly in a browser or serve it with any static server.

## Architecture

Three files implement the entire application:

- **`index.html`** — Semantic HTML structure: filter sidebar, certification grid, modal overlay, export button.
- **`style.css`** — Design system via CSS custom properties; supports light/dark mode. No classes are generated at runtime — all variants are pre-defined.
- **`app.js`** — All logic; no external dependencies. Uses a module-style pattern with a single `init()` entry point on `DOMContentLoaded`.

### Data

Certification records live in **`complete_certifications.json`** (authoritative, 96 entries) and the legacy `certifications_data.json`. The app loads `complete_certifications.json` at startup via `fetch()` and stores the result in the module-level `allCertifications` array.

Each certification object shape:
```json
{
  "name": "string",
  "issuer": "string",
  "date": "Mon YYYY | YYYY",
  "description": "string",
  "category": "string",
  "tags": ["string"],
  "credential_id": "optional string | URL",
  "expiry": "optional string"
}
```

### State & Data Flow

Global state is kept in two variables: `currentFilters` (search text, category, issuer, year) and `filteredCertifications` (current result set). The flow is always:

```
user interaction → update currentFilters → applyFilters() → renderCertifications()
```

`applyFilters()` chains filter predicates over `allCertifications` and sets `filteredCertifications`. `renderCertifications()` clears and repopulates the DOM grid.

### Key Functions (app.js)

| Function | Responsibility |
|---|---|
| `init()` | Fetch JSON, populate filter dropdowns, attach event listeners |
| `applyFilters()` | Apply search + category + issuer + year predicates |
| `renderCertifications()` | Clear grid, call `createCertificationCard()` for each result |
| `createCertificationCard()` | Build and return a card DOM element |
| `openModal(cert)` / `closeModal()` | Show/hide certification detail modal |
| `exportToPDF()` | Trigger `window.print()` after toggling print-mode class |

### CSS Design System

All design tokens are CSS custom properties on `:root` in `style.css`. Categories:
- Colors: `--color-background`, `--color-surface`, `--color-primary`, semantic states (success/warning/error/info)
- Spacing: `--space-xs` through `--space-2xl`
- Shadows: `--shadow-xs` through `--shadow-lg`
- Dark mode: overrides via `@media (prefers-color-scheme: dark)` and `[data-color-scheme="dark"]`
- Responsive breakpoints: 480px, 768px, 1024px, 1280px

### Adding a Certification

Add an object to the array in `complete_certifications.json` following the shape above. The `date` field drives sorting and the "recent" badge (within 12 months). The `category` and `issuer` fields are used to auto-populate filter dropdowns — no other changes needed.
