# Dark Desktop Studio

A lightweight, responsive desktop-wallpaper gallery. The site is static HTML, CSS and vanilla JavaScript; it does not require a paid backend or a build service.

## Preview locally

Serve the repository root with any static HTTP server and open the local URL. Do not open `index.html` as a `file://` URL: the browser fetches `wallpapers.json` and may block that request.

## Add a wallpaper

1. Create an original or properly licensed 3840×2160 (or higher) master image.
2. Export a lightweight 1200×675 JPG preview.
3. Put the master in `downloads/` and preview in `assets/previews/`.
4. Add one object to `wallpapers.json` with a unique `id`, title, declared category, description, preview path, download path, filename, resolution, aspect and useful search tags.
5. Run `node scripts/validate-catalog.mjs` from the repository root before committing.

The gallery’s “Newest first” view uses catalog insertion order, so append new wallpaper records to the end of `wallpapers.json`; A–Z sorting is alphabetical.

Never claim a resolution that has not been checked. Keep the source URL, creator, exact licence and required attribution for every third-party asset. Prefer original artwork, CC0 or public-domain works; CC BY and CC BY-SA are usable only when their attribution and share-alike conditions are followed. Do not assume an image is free merely because it is publicly viewable. Unsplash's licence excludes compiling images to replicate a competing service, and Pexels prohibits redistributing its content as wallpapers or on a competing wallpaper platform, so neither is an approved bulk wallpaper source for this project. Do not use AI-generated images as evidence of real photography.

## Catalog validation

The dependency-free validator checks JSON structure, required fields, unique IDs/titles, declared categories, resolution format, safe repository-relative paths, the existence of every preview/master file, and the actual PNG dimensions of each master against its declared resolution.

Current editorial target: 50 reviewed wallpapers. The validator reports the real count and warns when the target has not yet been reached; it never fabricates placeholder entries.
