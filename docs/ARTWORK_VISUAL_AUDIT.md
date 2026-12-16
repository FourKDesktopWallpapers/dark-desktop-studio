# Artwork Visual Audit — Quality Refresh

Date: 2026-12-16
Branch: quality-refresh/strict-artwork-gate

## Purpose
Record actual visual inspection separately from pixel dimensions. A 3840x2160 PNG is not automatically a premium wallpaper.

## Sample reviewed
The first five catalog masters were fetched from this branch and visually inspected:

| ID | Title | Declared master size | Visual review |
|---|---|---:|---|
| dds-001 | Obsidian Aurora | 3840x2160 | REJECT — basic geometric/vector composition; insufficient visual depth and detail |
| dds-002 | Liquid Gold — Obsidian Flow | 3840x2160 | REJECT — simple ribbon/line motif; not premium photographic or richly rendered artwork |
| dds-003 | Emerald Monolith Hall | 3840x2160 | REJECT — sparse abstract geometric illustration; weak architectural realism/detail |
| dds-004 | Teal Dreamwood | 3840x2160 | REJECT — simple skyline/bar illustration; does not meet premium nature-art direction |
| dds-005 | Neon Rain District | 3840x2160 | REJECT — basic block skyline and line accents; lacks convincing city depth, lighting, and atmosphere |

## Evidence and limitations
- Repository tree contains 55 PNG files under downloads/masters and 55 JPG files under assets/previews/generated.
- Catalog declares 3840x2160 masters and 1600x900 previews.
- File counts and declared dimensions do not establish visual quality or prove original native-resolution artwork.
- Fifteen examples above were visually rejected despite the declared 4K dimensions.
- This is a sample audit only; the remaining 40 masters have not yet been visually reviewed.

## Acceptance standard for replacement artwork
1. Distinctive composition with a clear focal subject.
2. High visual detail, convincing lighting/materials, and depth appropriate to the category.
3. Desktop-friendly negative space; no text, logos, watermarks, or UI.
4. Distinct concepts; no near-duplicate palette, layout, or subject.
5. Real 16:9 source with verified pixel dimensions of at least 3840x2160.
6. Preview generated from the approved master at exactly 1600x900.
7. Visual review recorded only after inspecting the actual image.
8. Keep old assets until replacements pass review and site QA passes.

## Next work
- Visually audit the remaining 40 existing masters.
- Produce replacement artwork in small reviewable batches, starting with high-impact categories.
- Upload approved binary assets, update catalog references, render previews, then run the combined validator and browser QA workflow.
- Do not merge or deploy until all required checks pass.

## Second sample batch — visually inspected

| ID | Title | Declared master size | Visual review |
|---|---|---:|---|
| dds-006 | True Black Geometric Monoliths | 3840x2160 | REJECT — abstract polygon and orbital line motif; lacks rich material detail and a distinctive premium scene |
| dds-007 | Liquid Gold on Obsidian — Vector Flow | 3840x2160 | REJECT — simple flat teal leaf/ribbon vector motif; weak detail and visual depth |
| dds-008 | Bioluminescent Deep Sea Abyss | 3840x2160 | REJECT — single gradient sphere with orbit line on flat background; not a convincing underwater scene |
| dds-009 | Minimalist Neon Line Art Topographies | 3840x2160 | REJECT — simple ringed sphere and flat horizon; insufficient subject detail and depth |
| dds-010 | Eclipse and Corona Solar Rings | 3840x2160 | REJECT — minimal abstract orbital illustration; does not deliver a detailed solar/celestial scene |

Total reviewed: 10 of 55. Total rejected: 10 of 10 reviewed. Remaining 45 not yet visually reviewed.

## Third sample batch — visually inspected

| ID | Title | Declared master size | Visual review |
|---|---|---:|---|
| dds-011 | Matte Carbon Fiber and Titanium | 3840x2160 | REJECT — generic abstract polygon with orbital rings; no convincing carbon-fiber/titanium material texture or product-grade detail |
| dds-012 | Single-Stem Botanical in Darkness | 3840x2160 | REJECT — flat stylized leaf vector; lacks botanical realism, fine leaf structure, and photographic lighting |
| dds-013 | Anodized Aluminum and Brushed Obsidian | 3840x2160 | REJECT — near-identical composition to dds-011; duplicate concept/layout and insufficient material realism |
| dds-014 | OLED Ink Drop Dispersion | 3840x2160 | REJECT — near-identical orbital polygon composition to dds-011/013; does not depict convincing fluid/ink dispersion |
| dds-015 | Minimalist Laser-Etched Circuitry | 3840x2160 | REJECT — simple glowing sphere and line motif; not a detailed circuit-board macro or premium technology scene |

Total reviewed: 15 of 55. Total rejected: 15 of 15 reviewed. Remaining 40 not yet visually reviewed.
