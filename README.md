# Brine — The Pickle Atlas

A deep, static field guide to pickles: 53 atlas entries from eight regions, 21 tested-style recipes, eight long-form guides, a brine calculator and a pickle matchmaker.

Live path: **https://shubhamtatvamasi.com/pickles/**

## The name

The project needed a name that works at `/pickles/`, reads well in a logo, and signals depth rather than a recipe blog. Options considered:

| Name | Why it works | Why it lost |
|---|---|---|
| **Brine** | The medium that connects every tradition; short, ownable, looks good in type | Slightly abstract on its own |
| The Pickle Atlas | Instantly explains the product | Long, generic, hard to use as a brand |
| Crock | Tactile, traditional, memorable | Narrow; suggests only fermented pickles |
| Sour | Bold and editorial | Ambiguous, negative connotation for some |
| Jar | Simple and warm | Too generic to search |

**Chosen: Brine**, with **The Pickle Atlas** as the subtitle. The design uses a field-guide visual language: paper, ink, acid yellow, brine green, hand-built jar illustrations and editorial typography.

## Stack

- **Astro 7** — static site generation, routing, SEO, sitemap, RSS
- **Svelte 5** — interactive islands (atlas filters, recipe filters, brine calculator, pickle matchmaker, mobile nav)
- **TypeScript** — typed content models
- **No UI framework** — a hand-written CSS design system in `src/styles/global.css`
- **Fraunces + Inter** — self-hosted via Fontsource, no external font requests
- **GitHub Actions + GitHub Pages** — build and deploy on every push to `main`

## What is inside

| Section | Count | Route |
|---|---|---|
| Pickle atlas | 53 entries | `/atlas/`, `/atlas/[slug]/` |
| Recipes | 21 | `/recipes/`, `/recipes/[slug]/` |
| Guides | 8 + glossary | `/learn/`, `/learn/[guide]/` |
| Tools | 2 interactive | `/tools/` |
| Reference | sources, about, 404, RSS | `/sources/`, `/about/`, `/rss.xml` |

The atlas covers East Asia, Southeast Asia, South Asia, the Middle East and Caucasus, Europe, Africa, the Americas and Oceania, with region, method, ingredient, heat, tang and crunch metadata. Every entry has a story, a technique summary, serving suggestions and a fact.

## Local development

```bash
npm install
npm run dev          # http://localhost:4321/pickles/
npm run build        # static output in dist/
npm run preview      # preview the production build
npm test             # calculator unit tests
npm run check        # Astro + TypeScript checks
npm run check:links  # validate links, landmarks and JSON-LD in dist/ (build first)
```

Node 22.23.4 or newer is required (Node 24 or newer is recommended).

## Project structure

```
src/
  components/        Astro + Svelte components
  data/
    pickles/         Atlas entries by region
    pickles.ts       Combined data + helpers
    recipes/         Recipe library
    recipes.ts       Combined data + helpers
    learn.ts         Guide metadata
    types.ts         Content types
  layouts/           Base layout
  lib/site.ts        Site config, nav, URL helpers
  pages/             Routes
  styles/global.css  Design system
scripts/             Generated-site validation
public/              favicon, OG image, robots.txt
.github/workflows/   CI + GitHub Pages deployment
```

## Deployment

The workflow at `.github/workflows/deploy.yml` audits dependencies, type-checks, runs unit tests, builds and validates the generated site on pushes to `main` and pull requests. Successful `main` builds deploy the `dist/` folder with GitHub Pages.

One-time setup in the repository:

1. Go to **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. If the site is served from `https://shubhamtatvamasi.com/pickles/`, the repository should be named `pickles` under the `shubhamtatvamasi` account, and the custom domain must be configured on the user site (`shubhamtatvamasi.github.io`) or on this repository, depending on how the domain is set up.
4. If you use a custom domain directly on this repository, add a `CNAME` file in `public/` with the domain. Do not add it if the domain is managed by the user site, or GitHub Pages may conflict.

### Base path

`astro.config.mjs` sets:

```js
site: 'https://shubhamtatvamasi.com',
base: '/pickles',
```

All internal links go through `url()` in `src/lib/site.ts`. The URL helpers read Astro's `SITE` and `BASE_URL` environment values, so the config is the single source for the origin and base path. If the site moves to the domain root, set `base: '/'` and update the sitemap URL in `public/robots.txt`.

Crawlers normally read robots.txt only at the origin root. Because this project's file is emitted at `/pickles/robots.txt`, the parent site's `https://shubhamtatvamasi.com/robots.txt` must also reference `https://shubhamtatvamasi.com/pickles/sitemap-index.xml`.

## Editing content

- **Add a pickle:** create an object in the relevant `src/data/pickles/*.ts` file. The type in `src/data/types.ts` will guide you. The atlas index, region counts, filters, detail pages, sitemap and JSON-LD update automatically.
- **Add a recipe:** add an object to `src/data/recipes/fermented.ts` or `vinegar.ts`. The recipe index, filters, detail page, recipe schema and RSS update automatically.
- **Add a guide:** add metadata to `src/data/learn.ts` and create `src/pages/learn/[slug].astro` using `ArticleLayout.astro`. Add it to the learn index if it should be featured.
- **Update the name/description:** edit `src/lib/site.ts`.

## Content standards

- Safety claims follow USDA, CDC, NCHFP and university extension guidance. Recipes state their storage requirements. Do not add shelf-stable or ambient-storage directions unless the complete ingredient ratios and process come from a specific research-based tested recipe, including its altitude table.
- Historical claims are cross-checked where possible; contested claims are flagged in the text.
- The flavour scales (heat 0–3, tang 1–5, crunch 1–3) are editorial judgments, not measurements.
- Illustrations are original SVG, not stock images, so there are no image licensing dependencies.

## Safety

Pickling can be dangerous if done incorrectly. The site is educational, not medical advice. Read `/learn/safety/` before making fermented or canned pickles. For shelf-stable products, use a tested recipe and follow its processing time and altitude adjustment. When in doubt, throw it out.

## License

Code: MIT. Text, data and illustrations: © Shubham Tatvamasi, all rights reserved unless stated otherwise. Sources are credited on `/sources/`.
