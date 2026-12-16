import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const catalogPath = path.join(root, "wallpapers.json");
const errors = [];
const warnings = [];
const fail = message => errors.push(message);
const warn = message => warnings.push(message);

function pngSize(file) {
  const buffer = Buffer.alloc(24);
  const fd = fs.openSync(file, "r");
  try {
    if (fs.readSync(fd, buffer, 0, 24, 0) < 24) return null;
  } finally {
    fs.closeSync(fd);
  }
  if (buffer.toString("hex", 0, 8) !== "89504e470d0a1a0a" ||
      buffer.toString("ascii", 12, 16) !== "IHDR") return null;
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

function svgSize(file) {
  const source = fs.readFileSync(file, "utf8").slice(0, 4096);
  const width = source.match(/<svg\b[^>]*\bwidth=["'](\d+)/i)?.[1];
  const height = source.match(/<svg\b[^>]*\bheight=["'](\d+)/i)?.[1];
  return width && height ? { width: +width, height: +height } : null;
}

function jpegSize(file) {
  const data = fs.readFileSync(file);
  if (data.length < 4 || data[0] !== 0xff || data[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < data.length) {
    if (data[offset] !== 0xff) { offset++; continue; }
    const marker = data[offset + 1];
    offset += 2;
    if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (offset + 2 > data.length) break;
    const length = data.readUInt16BE(offset);
    if (length < 2 || offset + length > data.length) break;
    if ([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(marker)) {
      return { height: data.readUInt16BE(offset + 3), width: data.readUInt16BE(offset + 5) };
    }
    offset += length;
  }
  return null;
}

function imageSize(file) {
  const extension = path.extname(file).toLowerCase();
  if (extension === ".png") return pngSize(file);
  if (extension === ".jpg" || extension === ".jpeg") return jpegSize(file);
  if (extension === ".svg") return svgSize(file);
  return null;
}

function localFile(relativePath, label, id) {
  if (typeof relativePath !== "string" || !relativePath.trim()) {
    fail("[" + id + "] Missing " + label + " path.");
    return null;
  }
  if (/^(https?:)?\/\//i.test(relativePath) || path.isAbsolute(relativePath)) {
    fail("[" + id + "] " + label + " must be repository-relative.");
    return null;
  }
  const resolved = path.resolve(root, relativePath);
  if (!resolved.startsWith(root + path.sep)) {
    fail("[" + id + "] " + label + " path escapes repository.");
    return null;
  }
  if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
    fail("[" + id + "] Missing file: " + relativePath);
    return null;
  }
  return resolved;
}

function checkAspect(dimensions, declaredAspect, label, id) {
  if (!dimensions || !dimensions.width || !dimensions.height) {
    fail("[" + id + "] " + label + " must be a valid PNG or dimensioned SVG.");
    return;
  }
  if (!declaredAspect) return;
  const match = declaredAspect.match(/^(\d{1,2}):(\d{1,2})$/);
  if (!match) return;
  const expected = Number(match[1]) / Number(match[2]);
  const actual = dimensions.width / dimensions.height;
  if (Math.abs(actual - expected) > 0.01) {
    fail("[" + id + "] " + label + " dimensions do not match declared " + declaredAspect + " aspect.");
  }
}

if (!fs.existsSync(catalogPath)) {
  console.error("FAIL: wallpapers.json missing.");
  process.exit(1);
}

let catalog;
try {
  catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
} catch (error) {
  console.error("FAIL: invalid catalog JSON:", error.message);
  process.exit(1);
}

if (!Array.isArray(catalog.categories) || !catalog.categories.includes("All")) {
  fail('categories must include "All".');
}
if (!Array.isArray(catalog.wallpapers)) {
  fail("wallpapers must be an array.");
} else {
  const ids = new Set();
  const titles = new Set();
  const categories = new Set((catalog.categories || []).filter(name => name !== "All"));
  const uniquenessKeys = new Set();

  for (const [index, wallpaper] of catalog.wallpapers.entries()) {
    const id = wallpaper?.id || "row " + (index + 1);
    for (const field of ["id", "title", "category", "description", "preview", "download", "filename", "resolution"]) {
      if (typeof wallpaper?.[field] !== "string" || !wallpaper[field].trim()) {
        fail("[" + id + "] Missing required field " + field + ".");
      }
    }

    if (wallpaper?.id) {
      if (ids.has(wallpaper.id)) fail("Duplicate id: " + wallpaper.id);
      ids.add(wallpaper.id);
    }

    const normalizedTitle = (wallpaper?.title || "").trim().toLowerCase();
    if (normalizedTitle && titles.has(normalizedTitle)) fail("Duplicate title: " + wallpaper.title);
    if (normalizedTitle) titles.add(normalizedTitle);

    if (wallpaper?.category && !categories.has(wallpaper.category)) {
      fail("[" + id + "] Unknown category " + wallpaper.category);
    }
    if (wallpaper?.resolution && !/^\d{3,5}x\d{3,5}$/.test(wallpaper.resolution)) {
      fail("[" + id + "] Invalid resolution.");
    }
    if (wallpaper?.aspect && !/^\d{1,2}:\d{1,2}$/.test(wallpaper.aspect)) {
      fail("[" + id + "] Invalid aspect.");
    }
    if (wallpaper?.tags !== undefined &&
        (!Array.isArray(wallpaper.tags) || wallpaper.tags.some(tag => typeof tag !== "string" || !tag.trim()))) {
      fail("[" + id + "] Invalid tags.");
    }
    if (wallpaper?.filename && wallpaper?.download &&
        path.basename(wallpaper.download) !== wallpaper.filename) {
      fail("[" + id + "] Filename does not match download path.");
    }


    const sourceImage = localFile(wallpaper?.sourceImage, "sourceImage", id);
    if (sourceImage) {
      if (/\.svg$/i.test(sourceImage)) {
        fail("[" + id + "] sourceImage must be a raster image, not SVG.");
      } else {
        const sourceDimensions = imageSize(sourceImage);
        if (!sourceDimensions || sourceDimensions.width < 3840 || sourceDimensions.height < 2160) {
          fail("[" + id + "] sourceImage must be a decodable raster at least 3840x2160; found " + (sourceDimensions ? sourceDimensions.width + "x" + sourceDimensions.height : "invalid image") + ".");
        } else if (Math.abs(sourceDimensions.width / sourceDimensions.height - 16 / 9) > 0.005) {
          fail("[" + id + "] sourceImage must use a 16:9 composition.");
        }
      }
    }
    const review = wallpaper?.qualityReview;
    if (review?.status !== "approved" || !review?.reviewer || !review?.notes || !review?.uniquenessKey) {
      fail("[" + id + "] Explicit approved visual review and unique concept key are required.");
    }
    if (review?.uniquenessKey && uniquenessKeys.has(review.uniquenessKey)) {
      fail("[" + id + "] Duplicate qualityReview.uniquenessKey: " + review.uniquenessKey);
    }
    if (review?.uniquenessKey) uniquenessKeys.add(review.uniquenessKey);
    if (!wallpaper?.sourceUrl || !wallpaper?.creator || !wallpaper?.license) {
      fail("[" + id + "] sourceUrl, creator and license provenance are required.");
    }

    const previewPath = localFile(wallpaper?.preview, "preview", id);
    const masterPath = localFile(wallpaper?.download, "download", id);

    if (previewPath) {
      const previewDimensions = imageSize(previewPath);
      checkAspect(previewDimensions, wallpaper?.aspect, "Preview", id);
      if (!previewDimensions || previewDimensions.width !== 1600 || previewDimensions.height !== 900) {
        fail("[" + id + "] Preview must be exactly 1600x900; found " + (previewDimensions ? previewDimensions.width + "x" + previewDimensions.height : "invalid image") + ".");
      }
    }
    if (masterPath) {
      if (/\.svg$/i.test(masterPath)) fail("[" + id + "] Master must be raster PNG/JPG, not SVG.");
      const dimensions = imageSize(masterPath);
      if (!dimensions) {
        fail("[" + id + "] Master must be a valid PNG or JPEG raster image.");
      } else {
        const declared = wallpaper?.resolution?.match(/^(\d{3,5})x(\d{3,5})$/);
        if (declared &&
            (dimensions.width !== Number(declared[1]) || dimensions.height !== Number(declared[2]))) {
          fail("[" + id + "] Declared resolution does not match actual master dimensions.");
        }
        checkAspect(dimensions, wallpaper?.aspect, "Master", id);
        if (dimensions.width !== 3840 || dimensions.height !== 2160) {
          fail("[" + id + "] Master must be exactly 3840x2160; found " + dimensions.width + "x" + dimensions.height + ".");
        }
      }
    }


  }
}

if (errors.length) {
  console.error("FAIL: " + errors.length + " catalog issue(s).");
  errors.forEach(error => console.error(" - " + error));
  process.exit(1);
}

const count = catalog.wallpapers.length;
const categoryCounts = Object.fromEntries(
  (catalog.categories || [])
    .filter(name => name !== "All")
    .map(name => [name, catalog.wallpapers.filter(wallpaper => wallpaper.category === name).length])
);

console.log("PASS: catalog, safe paths, master dimensions and preview dimensions valid (" + count + " wallpapers).");
console.log("Category counts:", JSON.stringify(categoryCounts));

if (warnings.length) {
  console.warn("PROVENANCE REVIEW: " + warnings.length + " record(s).");
  warnings.forEach(warning => console.warn(" - " + warning));
}
if (count < 50) console.warn("INCOMPLETE: " + count + "/50 wallpapers.");
