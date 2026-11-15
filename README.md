# whereproject

Astro rebuild of the archived whereproject blog (2003–2010, originally at whereproject.timlindgren.com), migrated off WordPress/Hostinger. This is a frozen archive — no active editing going forward, just a static site preserving the original content and URL patterns.

## Content pipeline

- `archive/wp-api-raw/` — raw JSON pulled from the live WordPress REST API (posts, pages, media, categories, tags) on 2026-11-15. Source of truth for the migration.
- `archive/wp-export-raw/` — an earlier, messier WordPress export (raw unconverted HTML/flexinode markup) kept as a backup/cross-check only. Not used to build the site. Delete once the live site is verified against `archive/wp-api-raw/`.
- `src/content/posts/` and `src/content/pages/` — converted Markdown (via pandoc, HTML → GFM) generated from `archive/wp-api-raw/posts.json` and the `about-2` page. Regenerate with the script history in this repo if the source JSON changes; there's no live round-trip to WordPress.
- `public/images/wp/` — the full WordPress media library plus inline post-image variants, downloaded from the live site before the Nov 25 Hostinger renewal lapsed.

## URL patterns (preserved from WordPress)

- Posts: `/<slug>/`
- Categories: `/category/<slug>/`
- Archives index: `/archives/`
- Categories index: `/categories/`
- About: `/about/`

## Hosting

Targeting GitHub Pages (small image footprint, no object storage needed).

## Commands

| Command | Action |
| :--- | :--- |
| `npm install` | Install dependencies |
| `npm run dev` | Start local dev server at `localhost:4321` |
| `npm run build` | Build production site to `./dist/` |
| `npm run preview` | Preview the build locally |

Requires Node >=22.23.4 — this machine's default `node` (via nvm) is older; run `nvm use v22.23.5` (or any installed >=22.23.4) before building.
