import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const catalogPath = path.join(root, "wallpapers.json");
const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
if (!Array.isArray(catalog.wallpapers) || catalog.wallpapers.length < 50) {
  throw new Error("Expected at least 50 wallpaper records; refusing incomplete rasterization.");
}
const slug = value => value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const exists = p => fs.existsSync(path.join(root, p));
const output = async (source, destination, format, width, height) => {
  const target = path.join(root, destination);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  let pipeline = sharp(path.join(root, source), { density: 96 }).resize(width, height, { fit: "fill" });
  if (format === "png") pipeline = pipeline.png({ compressionLevel: 9, adaptiveFiltering: true });
  else pipeline = pipeline.jpeg({ quality: 86, mozjpeg: true, progressive: true });
  await pipeline.toFile(target);
  const meta = await sharp(target).metadata();
  if (meta.width !== width || meta.height !== height) {
    throw new Error("Incorrect dimensions for " + destination + ": " + meta.width + "x" + meta.height);
  }
};
for (const item of catalog.wallpapers) {
  const source = item.sourceVector || item.download;
  if (!source || !source.toLowerCase().endsWith(".svg") || !exists(source)) {
    throw new Error("Missing original SVG source for " + item.id + ": " + source);
  }
  const name = item.id + "-" + slug(item.title);
  const master = "downloads/masters/" + name + ".png";
  const preview = "assets/previews/generated/" + name + ".jpg";
  await output(source, master, "png", 3840, 2160);
  await output(source, preview, "jpg", 1600, 900);
  item.sourceVector = source;
  item.download = master;
  item.preview = preview;
  item.filename = path.basename(master);
  item.resolution = "3840x2160";
  item.previewResolution = "1600x900";
  item.format = "PNG";
}
for (let i = 1; i <= 3; i++) {
  const source = "assets/pinterest-launch-" + i + ".svg";
  if (!exists(source)) throw new Error("Missing Pinterest source creative: " + source);
  const target = "assets/pinterest/pinterest-launch-" + i + ".png";
  fs.mkdirSync(path.dirname(path.join(root, target)), { recursive: true });
  await sharp(path.join(root, source), { density: 96 })
    .resize(1000, 1500, { fit: "fill" })
    .png({ compressionLevel: 9 })
    .toFile(path.join(root, target));
  const meta = await sharp(path.join(root, target)).metadata();
  if (meta.width !== 1000 || meta.height !== 1500) throw new Error("Pinterest creative must be 1000x1500: " + target);
}
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + "\n");
console.log("RASTER PASS: " + catalog.wallpapers.length + " x 3840x2160 PNG masters, " + catalog.wallpapers.length + " x 1600x900 JPG previews, 3 x 1000x1500 Pinterest PNG creatives.");
