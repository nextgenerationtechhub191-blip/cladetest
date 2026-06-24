# cladetest

A landing page built to the **De Stijl Abstrato** design system — geometric,
minimalist, structured neoplasticism: primary red/blue/yellow blocks, bold
black rules, sharp corners, and asymmetric grid composition.

The demo product is **Rietveld**, a fictional composition-first layout engine.

## Files

- `index.html` — page structure (nav, asymmetric hero, zig-zag features, composition showcase, metrics, pricing, CTA, footer)
- `styles.css` — design tokens + all styling. Light/dark planes via `[data-theme]`
- `main.js` — theme toggle (persisted) and staggered scroll-reveal animations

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
