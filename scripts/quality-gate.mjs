import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const catalog = JSON.parse(fs.readFileSync(path.join(root, "wallpapers.json"), "utf8"));
const errors = [];
const seenConcepts = new Set();
const add = message => errors.push(message);

if (!Array.isArray(catalog.wallpapers) || catalog.wallpapers.length < 50) {
  add("Expected at least 50 wallpaper records.");
} else {
  for (const item of catalog.wallpapers) {
    const id = item?.id || "unknown";
    const source = item?.sourceImage;
    if (typeof source !== "string" || !source.trim()) {
      add("[" + id + "] sourceImage is required; SVG/vector-only source is not accepted.");
      continue;
    }
    if (/\.svg$/i.test(source) || /^(https?:)?\/\//i.test(source) || path.isAbsolute(source)) {
      add("[" + id + "] sourceImage must be a repository-relative raster file.");
      continue;
    }
    const file = path.resolve(root, source);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      add("[" + id + "] sourceImage missing or unsafe: " + source);
      continue;
    }
    const review = item.qualityReview;
    if (review?.status !== "approved" || !review?.reviewer || !review?.notes || !review?.uniquenessKey) {
      add("[" + id + "] explicit approved visual review and unique concept key are required.");
    }
    if (!review?.uniquenessKey || seenConcepts.has(review.uniquenessKey)) {
      add("[" + id + "] missing or duplicate uniquenessKey.");
    } else {
      seenConcepts.add(review.uniquenessKey);
    }
    if (!item.sourceUrl || !item.creator || !item.license) {
      add("[" + id + "] sourceUrl, creator and license provenance are required.");
    }
    try {
      const meta = await sharp(file).metadata();
      if (!["png", "jpeg", "webp"].includes(meta.format)) add("[" + id + "] unsupported raster format.");
      if (meta.width < 3840 || meta.height < 2160) {
        add("[" + id + "] source artwork must be at least 3840x2160 before export; found " + meta.width + "x" + meta.height + ".");
      }
      if (Math.abs(meta.width / meta.height - 16 / 9) > 0.005) {
        add("[" + id + "] source artwork must use a 16:9 composition.");
      }
    } catch (error) {
      add("[" + id + "] sourceImage cannot be decoded: " + error.message);
    }
  }
}

if (errors.length) {
  console.error("QUALITY GATE BLOCKED: " + errors.length + " issue(s).");
  for (const error of errors) console.error(" - " + error);
  process.exit(1);
}
console.log("QUALITY GATE PASS: " + catalog.wallpapers.length + " source masters meet file, resolution, provenance, uniqueness and review requirements.");
