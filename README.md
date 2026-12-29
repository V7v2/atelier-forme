# ATELIER FORME

> **Demo Website Notice:** This is a **conceptual portfolio demo website** built to showcase contemporary architectural web design and frontend engineering craft. **Atelier Forme** and all three featured residences (*The Basalt Courtyard House*, *Villa Solitude on Granite*, *House of Filtered Light*) are **fictional conceptual studies** — not real client commissions. No form submissions are transmitted.

## Stack
- **Next.js 15** (App Router, TypeScript, static site generation via `generateStaticParams`)
- **Tailwind CSS v4** with disciplined 5-token palette (`Obsidian #171714`, `Warm Ivory #E9E5DC`, `Stone #A69B89`, `Walnut #66594B`, `Sage #777B70` accent)
- **Typography:** `Cormorant Garamond` + `Inter` via `next/font/google`
- **Motion:** `framer-motion` with strict `prefers-reduced-motion` safety (no WebGL / no Lenis)

## Development
```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```

## Photography Licensing
All 19 photographs in `public/images/` are sourced under the free [Unsplash License](https://unsplash.com/license) and serve purely as conceptual mood and architectural study imagery. Full provenance, credits, and source URLs are documented in [`src/data/asset-manifest.md`](./src/data/asset-manifest.md).
