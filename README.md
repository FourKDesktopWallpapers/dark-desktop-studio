# FourK Desktop Wallpapers

A responsive, free-to-browse 4K desktop wallpaper gallery built with static HTML, CSS, vanilla JavaScript and a JSON catalog. No paid backend or build service is required.

## Current collection

- 50 catalogued wallpapers
- 3840×2160 (16:9) SVG masters
- 10 browsing categories
- Search, category filters, favourites, preview dialog and direct downloads
- Responsive layout; no account or paid subscription required

The current launch collection is vector artwork, not photographic imagery. The website labels the artwork accurately and does not claim that SVG vector compositions are photographs.

## Add a wallpaper

1. Create an original or properly licensed 3840×2160 master (PNG or SVG).
2. Store it in `downloads/` and add a catalog record with a unique ID, title, category, description, resolution, aspect and tags.
3. Record the exact source URL, creator and licence. Never infer a licence from public visibility.
4. Run `node scripts/validate-catalog.mjs` before committing.

“Newest first” follows catalog insertion order. Append records to the end; A–Z sorting is alphabetical.

## Rights and provenance

The current catalog is made of project vector compositions. The stated permission is personal desktop use only; redistribution and resale are prohibited. For third-party assets, retain the exact source URL, creator, licence and required attribution. Wallhaven is a research benchmark, not a licence to republish uploads.

## Validation

The dependency-free validator checks JSON structure, required fields, unique IDs/titles, categories, resolution/aspect formats, safe local paths, asset existence and actual PNG/SVG dimensions. It reports missing provenance and the 50-wallpaper target.

## Research discipline

The production blueprint prioritizes testing a small representative launch set before scaling. Search and platform trends are directional evidence, not verified sales demand. Do not claim demand validation until direct search or account analytics exist.

## Official brand

**FourK Desktop Wallpapers** is the public brand identity. The repository and website use the FourK brand account. No paid services or promotions are required to browse the collection.
