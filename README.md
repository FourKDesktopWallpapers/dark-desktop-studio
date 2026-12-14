# Dark Desktop Studio

A responsive 4K desktop-wallpaper gallery built with static HTML, CSS, vanilla JavaScript and a JSON catalog. No paid backend or build service is required.

## Wallpaper formats
The collection supports original 3840×2160 SVG vector masters and PNG masters. SVG artwork is resolution-independent. Existing PNG assets remain unchanged. New original vector wallpapers are stored in `downloads/`; each SVG is used as both its preview and download to avoid duplicate assets.

## Add a wallpaper
1. Create an original or properly licensed 3840×2160 master (PNG or SVG).
2. Store it in `downloads/` and add a catalog record with unique ID, title, category, description, resolution, aspect and tags.
3. Record exact source URL, creator and licence. Never infer a licence from public visibility.
4. Run `node scripts/validate-catalog.mjs` before committing.

“Newest first” follows catalog insertion order. Append records to the end; A–Z sorting is alphabetical.

## Rights and provenance
The new SVG files are original vector compositions created for this project. The stated permission is personal desktop use; redistribution and resale are prohibited. For third-party assets, retain source URL, creator, exact licence and attribution. Wallhaven is a benchmark source, not a licence to republish uploads. Unsplash and Pexels restrictions make them unsuitable as bulk inventory for a competing wallpaper service.

## Validation
The dependency-free validator checks JSON structure, required fields, unique IDs/titles, categories, resolution/aspect formats, safe local paths, asset existence and actual PNG/SVG dimensions. It reports missing provenance and the 50-wallpaper target.

## Research discipline
The Phase 2 tracker recommends testing 10 sample designs before scaling to 200. Demand and competition scores remain hypotheses until direct Google Trends and Pinterest signals are captured. Workshop catalogue counts are supply proxies, not sales.
