import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { chromium } from "playwright";
import sharp from "sharp";

const root = process.cwd();
const catalog = JSON.parse(fs.readFileSync(path.join(root, "wallpapers.json"), "utf8"));
if (!Array.isArray(catalog.wallpapers) || catalog.wallpapers.length < 50) throw new Error("Expected at least 50 catalog items.");
const expectedCount = catalog.wallpapers.length;
for (const item of catalog.wallpapers) {
  for (const field of ["preview", "download"]) {
    const file = path.resolve(root, item[field]);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) throw new Error("Missing/unsafe " + field + " for " + item.id);
  }
  const master = await sharp(path.join(root, item.download)).metadata();
  const preview = await sharp(path.join(root, item.preview)).metadata();
  if (master.width !== 3840 || master.height !== 2160) throw new Error("Master dimensions invalid: " + item.id);
  if (preview.width !== 1600 || preview.height !== 900) throw new Error("Preview dimensions invalid: " + item.id);
}
for (let i=1;i<=3;i++) {
  const meta = await sharp(path.join(root, "assets/pinterest/pinterest-launch-"+i+".png")).metadata();
  if (meta.width!==1000 || meta.height!==1500) throw new Error("Pinterest creative dimensions invalid: "+i);
}
const mime = {".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg"};
const server = http.createServer((req,res)=>{
  let pathname;
  try { pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname); } catch { res.writeHead(400).end(); return; }
  if (pathname==="/") pathname="/index.html";
  const file=path.resolve(root,"."+pathname);
  if (!file.startsWith(root+path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404).end("Not found"); return; }
  res.writeHead(200,{"content-type":mime[path.extname(file).toLowerCase()]||"application/octet-stream","cache-control":"no-store"});
  fs.createReadStream(file).pipe(res);
});
await new Promise(resolve=>server.listen(4173,"127.0.0.1",resolve));
const browser=await chromium.launch({headless:true});
try {
  const desktop=await browser.newPage({viewport:{width:1440,height:1000},acceptDownloads:true});
  const errors=[];
  desktop.on("pageerror",e=>errors.push(e.message));
  await desktop.goto("http://127.0.0.1:4173/",{waitUntil:"networkidle"});
  await desktop.locator("#collection-count").waitFor();
  if (!(await desktop.locator("#collection-count").innerText()).includes(expectedCount + " wallpapers")) throw new Error("Desktop catalog count failed for " + expectedCount + " items.");
  if (await desktop.locator(".wallpaper-card").count()!==24) throw new Error("Desktop initial pagination failed.");
  const first=desktop.locator(".wallpaper-card").first();
  await first.locator(".preview-btn").click();
  if (!(await desktop.locator("#preview-dialog").evaluate(e=>e.open))) throw new Error("Preview dialog did not open.");
  await desktop.locator(".dialog-close").click();
  const downloadPromise=desktop.waitForEvent("download");
  await first.locator(".download-btn").click();
  const download=await downloadPromise;
  if (!download.suggestedFilename().endsWith(".png")) throw new Error("Download is not a PNG master.");
  await desktop.locator("#search").fill("Obsidian Aurora");
  if (await desktop.locator(".wallpaper-card").count()!==1) throw new Error("Search failed.");
  await desktop.locator("#search").fill("");
  await first.locator(".favorite-btn").click();
  await desktop.getByRole("button",{name:/Favorites/}).click();
  if (await desktop.locator(".wallpaper-card").count()!==1) throw new Error("Favorites filter failed.");
  await desktop.getByRole("button",{name:/All/}).click();
  const mobile=await browser.newPage({viewport:{width:390,height:844}});
  mobile.on("pageerror",e=>errors.push(e.message));
  await mobile.goto("http://127.0.0.1:4173/",{waitUntil:"networkidle"});
  await mobile.locator("#collection-count").waitFor();
  const columns=await mobile.locator("#wallpaper-grid").evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(" ").length);
  if (columns!==1) throw new Error("Mobile layout should use one column; found "+columns);
  if (await mobile.locator(".wallpaper-card").count()!==24) throw new Error("Mobile catalog rendering failed.");
  if (errors.length) throw new Error("Browser JS errors: "+errors.join("; "));
  console.log("BROWSER QA PASS: desktop 1440px + mobile 390px; catalog, search, favorites, preview dialog, PNG download and responsive grid.");
} finally {
  await browser.close();
  await new Promise(resolve=>server.close(resolve));
}
