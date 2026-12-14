# FourK Desktop Wallpapers

A responsive 4K desktop-wallpaper gallery built with static HTML, CSS, vanilla JavaScript and a JSON catalog. No paid backend or build service is required.

## Wallpaper formats
The public catalog contains 50 original 3840×2160 SVG vector wallpapers across 10 populated categories. SVG artwork is resolution-independent and each file includes explicit 4K dimensions. Five earlier PNG masters remain in repository history and storage but are not listed for public download because their original source/licence records were not available for verification.

## Add a wallpaper
1. Create an original or properly licensed 3840×2160 master (PNG or SVG).
2. Store it in `downloads/` and add a catalog record with unique ID, title, category, description, resolution, aspect and tags.
3. Record exact source URL, creator and licence. Never infer a licence from public visibility.
4. Run `node scripts/validate-catalog.mjs` before committing.

“Newest first” follows catalog insertion order. Append records to the end; A–Z sorting is alphabetical.

## Rights and provenance
The 50 catalogued SVG files are original vector compositions created for this project. Personal desktop use is permitted; redistribution and resale are prohibited. For third-party assets, retain source URL, creator, exact licence and attribution. Wallhaven is a benchmark source, not a licence to republish uploads. Unsplash and Pexels restrictions make them unsuitable as bulk inventory for a competing wallpaper service.

## Validation
The dependency-free validator checks JSON structure, required fields, unique IDs/titles, categories, resolution/aspect formats, safe local paths, asset existence and actual PNG/SVG dimensions. It reports missing provenance and the 50-wallpaper target.

## Research discipline
The Phase 2 tracker recommends testing 10 sample designs before scaling to 200. Demand and competition scores remain hypotheses until direct Google Trends and Pinterest signals are captured. Workshop catalogue counts are supply proxies, not sales.


## Official brand
The public brand name is **FourK Desktop Wallpapers**. Repository ownership and website metadata use the FourK Desktop Wallpapers account identity.


## Official brand
The public brand name is **FourK Desktop Wallpapers**. Repository ownership and website metadata use the FourK Desktop Wallpapers account identity.
