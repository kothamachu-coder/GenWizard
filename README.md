# Continuous Improvement — Accenture AIS (for Challenger)

A web-deployable static site presenting a Continuous Improvement portfolio across
Automation, Generative AI and Agentic AI use cases. Landing page uses a tile grid;
each tile links to a sub-page with deeper detail.

## Structure

```
site/
├── index.html              # Landing page with tile grid
├── css/
│   └── styles.css          # Full design system (Challenger-inspired palette)
├── js/
│   └── main.js             # Active-nav + footer year
└── pages/
    ├── automation.html
    ├── generative-ai.html
    ├── agentic-ai.html
    ├── roadmap.html
    └── contact.html
```

## Design

- **Palette** — inspired by challenger.com.au. Signature teal `#00A9AC`
  as the accent, deep navy `#0A1F44` for authority, warm coral `#E5734A` as a
  tertiary pop, on a clean near-white canvas.
- **Type** — Fraunces (editorial serif for headings) paired with Inter Tight
  (geometric sans for body), JetBrains Mono for labels and eyebrows.
- **Layout** — 12-column CSS Grid with tiles spanning 4/6/8 columns. Responsive
  down to mobile.
- **Motion** — subtle fade/slide on load, hover lift on tiles, arrow rotation
  micro-interaction. Honours `prefers-reduced-motion`.

## Deploy

It's a pure static site — no build step. Deploy by any of:

**GitHub Pages**
```bash
git init && git add . && git commit -m "init"
# push to a GitHub repo, then enable Pages on the main branch
```

**Netlify / Vercel / Cloudflare Pages**
Drag-and-drop the `site/` folder, or connect the repo. No build command, publish
directory is `site/` (or root if you unzip there).

**AWS S3 + CloudFront**
```bash
aws s3 sync site/ s3://your-bucket --delete
```

**Azure Static Web Apps** — point it at the `site/` folder.

**Local preview**
```bash
cd site
python3 -m http.server 8080
# open http://localhost:8080
```

## Customising

- Replace brand mark in the `.brand .mark` CSS block or swap in a logo SVG.
- Tile content is hand-edited in `index.html` — add/remove `<a class="tile">`
  blocks. Use `tile`, `tile half`, `tile wide`, or `tile feature` for sizing.
- KPI numbers and stats are placeholders — swap with real figures.
- Form in `contact.html` is a stub; wire it to Power Automate, a Functions
  endpoint, or Formspree for production.

## Notes

- Fonts load from Google Fonts. For air-gapped environments, self-host them.
- No external JS frameworks — just one small vanilla script.
- All colours are defined as CSS custom properties in `:root`, so rebranding is
  a single-file change.
