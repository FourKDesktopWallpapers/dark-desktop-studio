# Wallpaper Artwork Quality Standard

## Purpose
The collection is being rebuilt because 4K-sized exports of simple SVG illustrations were incorrectly treated as premium wallpapers. Pixel dimensions alone are not an artwork-quality signal.

## Acceptance requirements (every wallpaper)
1. **Original artwork:** use a distinct, full-resolution raster master. Do not upscale an SVG/vector illustration and call it premium.
2. **Resolution:** source artwork must be at least 3840×2160, 16:9, before repository export. No interpolation-only enlargement to reach 4K.
3. **Visual finish:** convincing material/subject detail, controlled lighting, coherent perspective, deliberate depth, clean edges, no obvious AI artifacts, malformed anatomy, text/watermarks, banding, or compression defects.
4. **Desktop composition:** main subject placement is intentional; provide usable negative space for desktop icons; avoid placing essential detail beneath common taskbar areas.
5. **Distinctness:** each record must have a unique visual concept and composition, not merely a colour variation or prompt variation of another record.
6. **Preview/master consistency:** preview must be a faithful crop/resize of the master, not a different image.
7. **Rights/provenance:** record source, creator/model, and license/usage basis. Do not use unlicensed third-party images.

## Required catalog fields
- `sourceImage`: repository-relative raster source path (PNG/JPG/WebP), at least 3840×2160.
- `qualityReview.status`: exactly `approved`.
- `qualityReview.reviewer`: reviewer identifier.
- `qualityReview.notes`: concise visual review notes.
- `qualityReview.uniquenessKey`: unique concept/composition key.
- `sourceUrl`, `creator`, `license`: provenance.

## Release rule
All records must pass the automated file, dimension, metadata, uniqueness and path checks, plus human visual review. Any failure blocks rendering, PR approval and deployment. A collection with fewer than 50 approved wallpapers must not be advertised as a complete 50+ collection.
