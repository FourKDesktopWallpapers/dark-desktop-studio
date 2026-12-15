import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.argv[2] || "premium_artwork_batch_01");
const manifestPath = path.join(root, "asset-manifest.json");
const errors = [];
const fail = message => errors.push(message);

function pngDimensions(file) {
  const data = fs.readFileSync(file);
  if (data.length < 24 || data.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a" || data.toString("ascii", 12, 16) !== "IHDR") return null;
  return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
}
function jpegDimensions(file) {
  const data = fs.readFileSync(file);
  if (data.length < 4 || data[0] !== 0xff || data[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < data.length) {
    if (data[offset] !== 0xff) { offset++; continue; }
    const marker = data[offset + 1]; offset += 2;
    if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (offset + 2 > data.length) break;
    const length = data.readUInt16BE(offset);
    if (length < 2 || offset + length > data.length) break;
    if ([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(marker)) {
      return { width: data.readUInt16BE(offset + 5), height: data.readUInt16BE(offset + 3) };
    }
    offset += length;
  }
  return null;
}
function safeAsset(relative, label, id) {
  if (typeof relative !== "string" || !relative.trim() || path.isAbsolute(relative)) {
    fail(`[${id}] Invalid ${label} path.`); return null;
  }
  const resolved = path.resolve(root, relative);
  if (!resolved.startsWith(root + path.sep) || !fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
    fail(`[${id}] Missing or unsafe ${label}: ${relative}`); return null;
  }
  return resolved;
}
if (!fs.existsSync(manifestPath)) {
  console.error(`FAIL: manifest not found: ${manifestPath}`); process.exit(1);
}
let manifest;
try { manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")); }
catch (error) { console.error(`FAIL: invalid manifest JSON: ${error.message}`); process.exit(1); }
if (!Array.isArray(manifest.assets) || manifest.assets.length === 0) fail("Manifest assets must be a non-empty array.");
const ids = new Set();
const files = new Set();
for (const asset of manifest.assets || []) {
  const id = asset?.id || "unknown";
  if (!asset?.id || ids.has(id)) fail(`[${id}] Missing or duplicate id.`);
  ids.add(id);
  for (const field of ["title","category","master","masterResolution","sourceResolution","preview","previewResolution"]) {
    if (typeof asset?.[field] !== "string" || !asset[field].trim()) fail(`[${id}] Missing ${field}.`);
  }
  for (const field of ["master","preview"]) {
    if (asset?.[field] && files.has(asset[field])) fail(`[${id}] Duplicate asset path ${asset[field]}.`);
    if (asset?.[field]) files.add(asset[field]);
  }
  const master = safeAsset(asset?.master, "master", id);
  const preview = safeAsset(asset?.preview, "preview", id);
  if (master) {
    const actual = pngDimensions(master);
    if (!actual) fail(`[${id}] Master is not a valid PNG.`);
    else if (`${actual.width}x${actual.height}` !== asset.masterResolution) fail(`[${id}] Master dimensions mismatch: ${actual.width}x${actual.height}.`);
    if (asset.masterResolution !== "3840x2160") fail(`[${id}] Master must be 3840x2160.`);
  }
  if (preview) {
    const actual = jpegDimensions(preview);
    if (!actual) fail(`[${id}] Preview is not a valid JPEG.`);
    else if (`${actual.width}x${actual.height}` !== asset.previewResolution) fail(`[${id}] Preview dimensions mismatch: ${actual.width}x${actual.height}.`);
    if (asset.previewResolution !== "1600x900") fail(`[${id}] Preview must be 1600x900.`);
  }
  if (asset?.upscaled === true) console.warn(`[QUALITY] ${id} is upscaled from ${asset.sourceResolution}; do not label as native 4K capture.`);
}
if (errors.length) {
  console.error(`FAIL: ${errors.length} artwork batch issue(s).`);
  errors.forEach(error => console.error(` - ${error}`));
  process.exit(1);
}
console.log(`PASS: ${manifest.assets.length} candidate artwork item(s); PNG/JPEG signatures, safe paths, uniqueness and declared dimensions verified.`);
console.log(`STATUS: ${manifest.status || "unspecified"} — this validator does not approve visual quality or publish assets.`);
