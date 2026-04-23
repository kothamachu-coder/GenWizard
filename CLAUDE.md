# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static portfolio site for Accenture's Application & Infrastructure Support (AIS) team, showcasing Continuous Improvement initiatives (automation, GenAI, Agentic AI) for a client called Challenger. No build step, no framework, no dependencies beyond Google Fonts.

## Local Development

```bash
python3 -m http.server 8080
# Open http://localhost:8080
```

No build, lint, or test commands exist — this is hand-edited static HTML/CSS/JS.

## Architecture

```
index.html          # Landing page: hero, 7-tile use-case grid, KPI strip, footer
css/styles.css      # Single-file design system (CSS custom properties, responsive grid, animations)
js/main.js          # Active nav highlighting + footer year injection (10 lines)
pages/
  automation.html   # Stream 01 deep-dive
  generative-ai.html
  agentic-ai.html
  roadmap.html      # FY26 delivery timeline
  contact.html      # Engagement form stub (needs backend wiring)
```

## Design System (`css/styles.css`)

All visual tokens live in `:root`. Key variables:
- **Brand colors**: `--teal-*` (primary, `#00A9AC`), `--navy-*` (authority), `--coral` (`#E5734A`), `--amber` (`#F2B544`)
- **Typography**: Fraunces (display/headings), Inter Tight (body), JetBrains Mono (labels/badges)
- **Layout**: 12-column CSS Grid, `--maxw: 1240px`
- **Easing**: `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`

Responsive breakpoints: 1020px → 860px → 760px → 720px → 640px (full-width tiles).

Tile sizing classes: `tile`, `tile.half`, `tile.wide`, `tile.feature`. Tiles get hover lift (`translateY(-4px)`), arrow rotation, and border color shift. All motion respects `prefers-reduced-motion`.

## Page Structure Pattern

Subpages (`pages/*.html`) follow a consistent layout:
- Sticky topbar (shared nav)
- Breadcrumb + status badge ("In production", etc.)
- Two-column: main content left, sticky metadata sidebar right
- Inline SVG icons (no image files)

## Deployment

- **GitHub Pages**: push to `main`, enable Pages in repo settings
- **Netlify/Vercel**: connect repo or drag-drop folder
- **S3**: `aws s3 sync . s3://bucket-name --delete`

## Contact Form

`pages/contact.html` form is a stub — wire the `<form>` action to Power Automate, Azure Functions, or Formspree to activate it.
