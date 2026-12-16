# Premium artwork batch import

This repository supports safe, offline-first import of new wallpaper assets without changing the live catalog until the files are present and validated.

## Candidate batch layout

```text
premium_artwork_batch_01/
  asset-manifest.json
  masters/<id>-<slug>.png
  previews/<id>-<slug>.jpg
```

Each manifest entry must declare a unique `id`, `title`, an existing site `category`, relative `master` and `preview` paths, `masterResolution: "3840x2160"`, `previewResolution: "1600x900"`, and the actual `sourceResolution`. Set `upscaled: true` when the generated source was smaller than the delivered master.

## Safe import sequence

1. Inspect the source artwork and preview visually. Reject duplicates, watermarks, malformed subjects, and low-detail outputs.
2. Run `node scripts/validate-artwork-batch.mjs <candidate-batch-folder>`.
3. Run a dry-run: `node scripts/import-artwork-batch.mjs <candidate-batch-folder> . --dry-run`.
4. Import: `node scripts/import-artwork-batch.mjs <candidate-batch-folder> .`.
5. Run `node scripts/validate-catalog.mjs` and `node scripts/qa-site.mjs`.
6. Only then open a PR and deploy. Do not run the renderer over imported AI artwork: it is designed to regenerate the existing SVG-backed collection.

The importer refuses duplicate IDs/titles, unknown categories, unsafe or missing paths, invalid file signatures/dimensions, and destination overwrites. It performs a dry-run without writing files. If a copy fails, it removes files copied during that attempt. The importer does not invent a public source URL or usage rights: it marks rights as pending unless the manifest supplies an approved license. Do not publish assets while rights are pending.

## Resolution honesty

A 3840×2160 file can still be an upscale from a smaller source. Keep `sourceResolution` and `upscaled` metadata truthful. Do not describe upscaled images as native 4K source captures. The importer records those fields in the catalog.

## Candidate batch status

### Batch 01 — 3 candidates

Alpine Golden Hour, Lion Valley Sentinel, and Rainforest Tiger Watch. All three masters are 3840×2160 PNG and previews are 1600×900 JPG. Their generated source resolution is about 1672×941, so all are explicitly marked upscaled. They are not in the live catalog.

### Batch 02 — 1 candidate

Abyssal Blue Mantas (Nature / underwater). Master: 3840×2160 PNG; preview: 1600×900 JPG. Source: 1672×941, center-cropped to 1672×940 for 16:9 before Lanczos resizing. It is explicitly marked `upscaled: true`. The preview was visually inspected for subject separation, desktop-icon negative space, and obvious generation artifacts. The candidate batch ZIP passed archive integrity and image dimension/signature checks. It is not in the live catalog and has not been deployed.

### Batch 03 — 1 candidate

Abyssal Eventide (Space / black hole). Master: 3840×2160 PNG; preview: 1600×900 JPG. Generated source: 1672×941, center-cropped to 1672×940 for exact 16:9 framing before Lanczos resizing and mild sharpening. It is explicitly marked `upscaled: true`. Visual review confirms a distinct cosmic subject, dark left-side negative space for desktop icons, and no visible text or watermark. ZIP integrity, PNG/JPEG signatures, dimensions, and manifest provenance checks passed. It is not in the live catalog and has not been deployed.

### Batch 04 — 1 candidate

Desert Observatory Afterglow (Architecture). Master: 3840×2160 PNG; preview: 1600×900 JPG. Generated source: 1648×928, center-cropped to 16:9 before Lanczos resizing and mild sharpening. It is explicitly marked `upscaled: true`; it is not native 4K. Visual review confirms the observatory is positioned on the right with broad dark negative space on the left for desktop icons. PNG/JPEG signatures, exact dimensions, manifest source-resolution fields, and ZIP integrity passed local checks. Rights status remains pending. This candidate is not in the live catalog and has not been deployed.

### Live catalog — 55 wallpapers

The current catalog now contains 55 records. The original 50-item collection and `dds-051` — Stormlight Coast — remain intact. Four additional original vector artworks are added in this release: `dds-052` Lion of the Ember Dunes (Fantasy), `dds-053` Alpine Glassfall (Landscape), `dds-054` Monsoon Neon District (Cyberpunk), and `dds-055` Jade Atrium After Rain (Architecture). Their source SVGs are committed; the repository workflow must rasterize their 3840×2160 PNG masters and 1600×900 JPG previews and pass catalog validation plus desktop/mobile browser QA before they are considered live.

The browser QA script checks the catalog count dynamically (minimum 50), so it remains valid after approved batches are imported. New vector art is generated as original SVG source, then rasterized by the workflow; it is not photographic imagery. Do not treat candidate batches 01–04 as published wallpaper inventory. They remain separate candidates and must pass rights review before publication; Batch 04 is explicitly pending rights. The live catalog's 51 records are separate from those candidate batches.
