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
const output = async (source, destination, format, width, height) => {
  const target = path.join(root, destination);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  let pipeline = sharp(path.join(root, source)).resize(width, height, { fit: "cover", position: "attention" });
  if (format === "png") pipeline = pipeline.png({ compressionLevel: 9, adaptiveFiltering: true });
  else pipeline = pipeline.jpeg({ quality: 88, mozjpeg: true, progressive: true });
  await pipeline.toFile(target);
  const meta = await sharp(target).metadata();
  if (meta.width !== width || meta.height !== height) {
    throw new Error("Incorrect dimensions for " + destination + ": " + meta.width + "x" + meta.height);
  }
};
for (const item of catalog.wallpapers) {
  const source = item.sourceImage;
  if (!source || !/\.(png|jpe?g|webp)$/i.test(source)) {
    throw new Error("Missing approved raster sourceImage for " + item.id + ": " + source);
  }
  const name = item.id + "-" + slug(item.title);
  const master = "downloads/masters/" + name + ".png";
  const preview = "assets/previews/generated/" + name + ".jpg";
  await output(source, master, "png", 3840, 2160);
  await output(source, preview, "jpg", 1600, 900);
  item.download = master;
  item.preview = preview;
  item.filename = path.basename(master);
  item.resolution = "3840x2160";
  item.previewResolution = "1600x900";
  item.format = "PNG";
}
for (let i = 1; i <= 3; i++) {
  const source = "assets/pinterest-launch-" + i + ".svg";
  if (!fs.existsSync(path.join(root, source))) throw new Error("Missing Pinterest source creative: " + source);
  const target = "assets/pinterest/pinterest-launch-" + i + ".png";
  fs.mkdirSync(path.dirname(path.join(root, target)), { recursive: true });
  await sharp(path.join(root, source))
    .resize(1000, 1500, { fit: "cover", position: "attention" })
    .png({ compressionLevel: 9 })
    .toFile(path.join(root, target));
  const meta = await sharp(path.join(root, target)).metadata();
  if (meta.width !== 1000 || meta.height !== 1500) throw new Error("Pinterest creative must be 1000x1500: " + target);
}
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + "\n");
console.log("RASTER PASS: " + catalog.wallpapers.length + " source-verified 3840x2160 PNG masters, " + catalog.wallpapers.length + " 1600x900 JPG previews, 3 Pinterest creatives.");
