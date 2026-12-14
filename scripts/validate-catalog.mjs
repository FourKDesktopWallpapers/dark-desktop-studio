import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const catalogPath = path.join(root, "wallpapers.json");
const errors = [];
const warnings = [];

function fail(message) { errors.push(message); }
function warn(message) { warnings.push(message); }

function readPngDimensions(filePath) {
  const header = Buffer.alloc(24);
  const fd = fs.openSync(filePath, "r");
  try {
    if (fs.readSync(fd, header, 0, header.length, 0) < header.length) return null;
  } finally {
    fs.closeSync(fd);
  }
  if (header.toString("hex", 0, 8) !== "89504e470d0a1a0a" || header.toString("ascii", 12, 16) !== "IHDR") return null;
  return { width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
}

function existsInsideRepo(relativePath, label, id) {
  if (typeof relativePath !== "string" || !relativePath.trim()) {
    fail(`[${id}] Missing ${label} path.`);
    return;
  }
  if (/^(https?:)?\/\//i.test(relativePath) || path.isAbsolute(relativePath)) {
    fail(`[${id}] ${label} must be a repository-relative file path.`);
    return;
  }
  const resolved = path.resolve(root, relativePath);
  if (!resolved.startsWith(root + path.sep)) {
    fail(`[${id}] ${label} path escapes the repository.`);
    return;
  }
  if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
    fail(`[${id}] ${label} file not found: ${relativePath}`);
  }
}

if (!fs.existsSync(catalogPath)) {
  console.error("FAIL: wallpapers.json not found.");
  process.exit(1);
}

let catalog;
try {
  catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
} catch (error) {
  console.error("FAIL: wallpapers.json is invalid JSON:", error.message);
  process.exit(1);
}

if (!Array.isArray(catalog.categories) || !catalog.categories.includes("All")) {
  fail('categories must be an array containing "All".');
}
if (!Array.isArray(catalog.wallpapers)) {
  fail("wallpapers must be an array.");
} else {
  const ids = new Set();
  const titles = new Set();
  const categories = new Set((catalog.categories || []).filter(name => name !== "All"));

  for (const [index, wallpaper] of catalog.wallpapers.entries()) {
    const id = wallpaper?.id || `row ${index + 1}`;
    for (const field of ["id", "title", "category", "description", "preview", "download", "filename", "resolution"]) {
      if (typeof wallpaper?.[field] !== "string" || !wallpaper[field].trim()) {
        fail(`[${id}] Required field "${field}" is missing.`);
      }
    }

    if (wallpaper?.id) {
      if (ids.has(wallpaper.id)) fail(`Duplicate wallpaper id: ${wallpaper.id}`);
      ids.add(wallpaper.id);
    }
    const normalizedTitle = (wallpaper?.title || "").trim().toLowerCase();
    if (normalizedTitle && titles.has(normalizedTitle)) fail(`Duplicate wallpaper title: ${wallpaper.title}`);
    if (normalizedTitle) titles.add(normalizedTitle);

    if (wallpaper?.category && !categories.has(wallpaper.category)) {
      fail(`[${id}] Category "${wallpaper.category}" is not declared in catalog.categories.`);
    }
    if (wallpaper?.resolution && !/^\d{3,5}x\d{3,5}$/.test(wallpaper.resolution)) {
      fail(`[${id}] Invalid resolution format: ${wallpaper.resolution}`);
    }
    if (wallpaper?.aspect && !/^\d{1,2}:\d{1,2}$/.test(wallpaper.aspect)) {
      fail(`[${id}] Invalid aspect format: ${wallpaper.aspect}`);
    }
    if (wallpaper?.tags !== undefined && (!Array.isArray(wallpaper.tags) || wallpaper.tags.some(tag => typeof tag !== "string" || !tag.trim()))) {
      fail(`[${id}] tags must be an array of non-empty strings.`);
    }
    if (typeof wallpaper?.filename === "string" && typeof wallpaper?.download === "string" &&
        path.basename(wallpaper.download) !== wallpaper.filename) {
      fail(`[${id}] filename must match the final segment of the download path.`);
    }

    existsInsideRepo(wallpaper?.preview, "preview", id);
    existsInsideRepo(wallpaper?.download, "download", id);
    if (typeof wallpaper?.download === "string") {
      const masterPath = path.resolve(root, wallpaper.download);
      if (masterPath.startsWith(root + path.sep) && fs.existsSync(masterPath) && fs.statSync(masterPath).isFile()) {
        const dimensions = readPngDimensions(masterPath);
        if (!dimensions) fail(`[${id}] Master image must be a valid PNG file.`);
        else if (wallpaper?.resolution && `${dimensions.width}x${dimensions.height}` !== wallpaper.resolution) {
          fail(`[${id}] Declared resolution ${wallpaper.resolution} does not match actual PNG dimensions ${dimensions.width}x${dimensions.height}.`);
        }
      }
    }

    if (!wallpaper?.sourceUrl || !wallpaper?.creator || !wallpaper?.license) {
      warn(`[${id}] Asset provenance is incomplete; verify source URL, creator and exact licence before publication.`);
    }
  }
}

if (errors.length) {
  console.error(`FAIL: ${errors.length} catalog issue(s) found.`);
  for (const error of errors) console.error(" - " + error);
  process.exit(1);
}

const count = catalog.wallpapers.length;
const categoryCounts = Object.fromEntries(
  (catalog.categories || []).filter(name => name !== "All").map(name => [
    name, catalog.wallpapers.filter(w => w.category === name).length
  ])
);
console.log(`PASS: Catalog structure and local asset paths are valid (${count} wallpapers).`);
console.log("Category counts:", JSON.stringify(categoryCounts));
if (warnings.length) {
  console.warn(`PROVENANCE REVIEW: ${warnings.length} wallpaper(s) need source/licence verification.`);
  for (const warning of warnings) console.warn(" - " + warning);
}
if (count < 50) {
  console.warn(`INCOMPLETE CONTENT: ${count}/50 wallpapers are published; ${50 - count} more approved assets are required.`);
}
