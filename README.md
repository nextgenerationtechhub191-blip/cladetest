# cladetest

A landing page built to the **De Stijl Abstrato** design system — geometric,
minimalist, structured neoplasticism: primary red/blue/yellow blocks, bold
black rules, sharp corners, and asymmetric grid composition.

## Pages

Two self-contained landing pages, both built to the same design system:

1. **`index.html`** — **Rietveld**, a fictional composition-first layout engine (SaaS).
   Nav, asymmetric hero, zig-zag features, composition showcase, metrics, pricing, CTA, footer.
2. **`conference/index.html`** — **GRID 2026**, a fictional design conference (event).
   Poster hero with ticker, facts bar, speaker grid, two-day program, ticket tiers, venue map, CTA, footer.

## Files

- `index.html` / `styles.css` / `main.js` — the Rietveld landing page
- `conference/` — the GRID 2026 landing page (same structure, self-contained)
- `components/button.html` — standalone primary button component (DESIGN.md §11)

`styles.css` holds design tokens + all styling, with light/dark planes via
`[data-theme]`. `main.js` provides a persisted theme toggle and staggered
scroll-reveal animations (transform/opacity only).

## Run

It's static — open `index.html` in a browser, or:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Design notes

DESIGN.md mixes the authentic De Stijl identity (primary colors, bold black
lines, sharp corners, asymmetry) with some generic SaaS boilerplate that
contradicts it (rounded corners, "no pure black", saturation caps). Where the
two conflict, the **named De Stijl identity wins** — that is the point of the
style. Non-conflicting rules are honored throughout: transform/opacity-only
motion with ease-out curves, no emojis (inline SVG icons only), JetBrains Mono
for metadata, responsive collapse below 768px, `100dvh`-safe layout, and
full light/dark support.
