# Research-led 50-wallpaper launch production plan

## Purpose
Build a representative first 50-wallpaper test collection. This is a launch experiment, not a claim that category demand has already been validated. Review actual site visits, downloads, saves and Pinterest engagement before expanding toward the planned 100–1,000+ catalog.

## Evidence and limits
The prior research review found:
- Wallhaven reported more than 1.335 million wallpapers; a 24-item quality sample had 19 items at 3840 px or wider. This supports treating UHD resolution as a baseline, not a differentiator by itself.
- Nature, landscape, mountains, space and futuristic themes showed positive view signals in the sampled Wallhaven data.
- Dark/black was a comparatively small niche (about 1.3% in the reviewed snapshot); keep OLED-black designs as a distinctive sub-collection, not the entire launch.
- Steam community item counts in the reviewed snapshot were strongest for Anime and Gaming, with meaningful signals for Abstract, Landscape, Nature, Cyberpunk and Fantasy. Steam counts measure community item volume, not wallpaper purchases.
- Wallhaven prohibits AI-generated art on its platform; its upload rules are not a licence or a demand proxy for this site's own catalogue.

These are directional platform signals only. They are not verified sales, search-volume or conversion data. Do not publish numerical demand rankings from them.

## Launch allocation (50 distinct designs)
| Collection | Count | Direction |
|---|---:|---|
| Landscape & mountains | 9 | Dramatic natural vistas, alpine light, coastlines, deserts |
| Nature & botanical | 7 | Forests, macro botanicals, underwater, wildlife-inspired scenes |
| Space & astronomy | 6 | Nebulae, eclipses, planets, deep-space scenes |
| Gaming-inspired original worlds | 6 | Original environments and atmosphere; no copyrighted characters or logos |
| Anime-inspired original illustration | 6 | Original characters/scenes only; no franchise imitation |
| Abstract & 3D art | 5 | Sculptural materials, fluid forms, geometric compositions |
| Cyberpunk & futuristic | 4 | Neon cityscapes, sci-fi architecture, atmospheric technology |
| Fantasy | 4 | Original mythic landscapes, castles, magical environments |
| OLED / true-black minimal | 3 | Deliberate negative space and restrained highlights |
| **Total** | **50** | |

## Production requirements
- Each design must be a distinct composition, not a recolour or crop of another asset.
- Master deliverable: 3840 × 2160 px, 16:9, PNG, sRGB, optimized for desktop use.
- Separate lightweight preview JPG/WebP for every master.
- Keep filenames stable and lowercase; use a unique catalog ID.
- Record title, category, concise description, tags, real dimensions, file size, creator/provenance and licence.
- Keep text, logos and watermarks out of the wallpaper artwork.
- Avoid repetitive focal placement; preserve usable negative space for desktop icons.
- Check image integrity, dimensions, visual duplicates and preview/download pairing before publication.

## Publication and QA checklist
1. Generate and visually review each original composition.
2. Verify PNG signature and actual dimensions; reject renamed SVG files.
3. Create and inspect a matching preview.
4. Upload both files to the downloads directory.
5. Update the matching wallpapers.json record to point to the real PNG and preview.
6. Run the existing dependency-free catalog validator.
7. Test search, every category, favourites, preview modal, download filename and mobile layout.
8. Verify the deployed GitHub Pages site and sample downloads from the public URL.
9. Measure actual engagement before expanding the collection.

## Current status (2026-12-15 — verified repository update)
The repository contains 50 catalog entries, 50 rasterized PNG masters at 3840 × 2160, and 50 matching JPG previews at 1600 × 900. The catalog points to these raster files and retains each SVG as its source vector. The existing GitHub Actions validation + browser QA workflow passed for the release branch, and the GitHub Pages deployment workflow completed successfully.

Important quality distinction: these 50 PNGs are raster exports of the existing vector compositions. They are valid 4K raster downloads, but they are not 50 newly created photorealistic or AI-generated image artworks. A successful dimension check does not establish premium visual quality, visual uniqueness, or desktop demand. The original SVG sources remain preserved.

The premium artwork upgrade is therefore still open. Keep the current live collection intact while producing a separately tracked, visually reviewed replacement batch. Do not claim the premium-art upgrade complete until each candidate has been inspected, matched with a preview, integrated into the catalog, and passed the existing validator and browser QA.