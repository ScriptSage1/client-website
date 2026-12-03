# Ramanalayas storefront

Enquiry-based storefront for Ramanalayas, a women's clothing boutique in Nellore. It shows 50 designs researched from the brand's YouTube channel, each with a pre-filled WhatsApp enquiry. There is no checkout.

## Run

```powershell
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (static)
npx playwright test  # end-to-end tests against the production build (port 3100)
npm run screenshots  # full-page screenshots at 7 viewports -> docs/screenshots
```

## GitHub Pages

Every push to `main` runs `.github/workflows/pages.yml`, which builds a static export (`GITHUB_PAGES=true`, served under `/client-website/`) and deploys it. Search engines are asked not to index it (`noindex` on every page) until `NEXT_PUBLIC_ALLOW_INDEXING=true`.

`research/`, `design/` and `docs/` are kept in the private working copy and are not in this repository.

## Where things are

| Path | What |
|---|---|
| `src/config/site.ts` | Contact details, store address, ordering terms (all marked unconfirmed) |
| `src/data/products.json` | Generated catalogue the site reads (do not edit by hand) |
| `research/tools/products_source.json` | Curated product research: edit this, then run `npm run catalog` |
| `research/` | Video inventory, transcripts, price evidence, product catalogue, contact sheets |
| `docs/PROJECT_REPORT.md` | What was done and how to maintain it |
| `docs/LAUNCH_CHECKLIST.md` | What the owner must confirm before going live |
| `DESIGN.md`, `PRODUCT.md` | Design system and product brief |
| `design/research/` | yum.design references, chosen direction, hero explorations |
| `docs/ASSET_LICENSES.md` | Asset and licence register |

`npm run catalog` (then `python -I research/tools/editorial_crops.py` for the 4:5 crops) needs the research Python environment described in `docs/ENVIRONMENT_SETUP.md`.

Indexing stays off until `NEXT_PUBLIC_ALLOW_INDEXING=true`. Do not deploy before the owner approves the photos and prices.
