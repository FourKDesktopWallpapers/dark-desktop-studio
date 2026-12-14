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

Never claim a resolution that has not been checked. Keep attribution and licence records for third-party assets. Do not use AI-generated images as evidence of real photography.

## Catalog validation

The dependency-free validator checks JSON structure, required fields, unique IDs/titles, declared categories, resolution format, safe repository-relative paths and the existence of every preview/master file.

Current editorial target: 50 reviewed wallpapers. The validator reports the real count and warns when the target has not yet been reached; it never fabricates placeholder entries.
