# FourK Desktop Wallpapers

A responsive, free-to-browse 4K desktop wallpaper gallery built with static HTML, CSS, vanilla JavaScript and a JSON catalog. No paid backend or build service is required.

## Current collection

- 55 catalogued wallpapers
- 3840×2160 (16:9) masters with matching 1600×900 JPG previews
- 10 browsing categories
- Search, category filters, favourites, preview dialog and direct downloads
- Responsive layout; no account or paid subscription required

The collection is original project vector artwork, not photographic imagery. The website labels the artwork accurately and does not claim that vector compositions are photographs. The 51st entry, Stormlight Coast (`dds-051`), and four new original artworks (`dds-052`–`dds-055`) are included in the catalog. The new artworks add a lion-led fantasy scene, alpine aurora landscape, neon city and jade architectural atrium. Each is authored as an original 3840×2160 vector master and rasterized to PNG/JPG by the repository workflow.

## Add a wallpaper

1. Create an original or properly licensed 3840×2160 master (PNG or SVG).
2. Store it in `downloads/` and add a catalog record with a unique ID, title, category, description, resolution, aspect and tags.
3. Record the exact source URL, creator and licence. Never infer a licence from public visibility.
4. Run `node scripts/validate-catalog.mjs` before committing.
5. For candidate PNG/JPG batches, follow [the premium artwork import guide](docs/PREMIUM_ARTWORK_IMPORT.md) and complete rights review before publication.

“Newest first” follows catalog insertion order. Append records to the end; A–Z sorting is alphabetical.

## Rights and provenance

The current catalog is made of project vector compositions. The stated permission is personal desktop use only; redistribution and resale are prohibited. For third-party assets, retain the exact source URL, creator, licence and required attribution. Wallhaven is a research benchmark, not a licence to republish uploads.

## Validation

The dependency-free validator checks JSON structure, required fields, unique IDs/titles, categories, resolution/aspect formats, safe local paths, asset existence and actual PNG/SVG dimensions. It reports missing provenance and the 50-wallpaper target. The browser QA validates every catalog master and preview, Pinterest creative dimensions, desktop and mobile rendering, search, favourites, preview and PNG downloads.

## Research discipline

The production blueprint prioritizes testing a small representative launch set before scaling. Search and platform trends are directional evidence, not verified sales demand. Do not claim demand validation until direct search or account analytics exist.

## Official brand

**FourK Desktop Wallpapers** is the public brand identity. The repository and website use the FourK brand account. No paid services or promotions are required to browse the collection.
