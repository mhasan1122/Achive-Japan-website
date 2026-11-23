/**
 * Converts PNG/JPG images in public/ to WebP and rewrites references in src/.
 *
 * - On-page references  -> /path/name.webp  (max 1920px wide, quality 80)
 * - Social/OG references (metadata `images: [...]` lines) -> /path/name-og.jpg
 *   (max 1200px wide, quality 82) because some share previews (e.g. WhatsApp)
 *   don't reliably render WebP.
 * - Originals are deleted after conversion.
 *
 * Usage: node scripts/convert-to-webp.js [--dry]
 */
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const ROOT = path.join(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const SRC_DIR = path.join(ROOT, "src");
const DRY = process.argv.includes("--dry");

const IMAGE_EXT = /\.(png|jpe?g)$/i;
const SRC_EXT = /\.(tsx?|jsx?|css|json|md)$/i;
const MIN_BYTES = 60 * 1024; // smaller files aren't worth converting
const SKIP = new Set(["/brand/logo.png"]); // used in JSON-LD schema; already small
const OG_LINE = /images:\s*\[/;

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });

const fmt = (b) => (b / 1024 / 1024).toFixed(2) + "MB";

async function main() {
  const srcFiles = walk(SRC_DIR).filter((f) => SRC_EXT.test(f));
  const sources = new Map(srcFiles.map((f) => [f, fs.readFileSync(f, "utf8")]));

  const images = walk(PUBLIC_DIR)
    .filter((f) => IMAGE_EXT.test(f))
    .map((f) => ({ abs: f, url: "/" + path.relative(PUBLIC_DIR, f).split(path.sep).join("/") }))
    .filter((i) => !SKIP.has(i.url) && fs.statSync(i.abs).size >= MIN_BYTES);

  // Guard against name collisions such as a.png + a.jpg -> a.webp
  const seen = new Map();
  for (const img of images) {
    const key = img.url.replace(IMAGE_EXT, "").toLowerCase();
    if (seen.has(key)) throw new Error(`Collision: ${seen.get(key)} and ${img.url}`);
    seen.set(key, img.url);
  }

  let before = 0;
  let after = 0;
  const unreferenced = [];

  for (const img of images) {
    const variants = [img.url, encodeURI(img.url)];
    let onPage = false;
    let og = false;
    for (const text of sources.values()) {
      for (const line of text.split("\n")) {
        if (!variants.some((v) => line.includes(v))) continue;
        if (OG_LINE.test(line)) og = true;
        else onPage = true;
      }
    }
    if (!onPage && !og) {
      unreferenced.push(img.url);
      continue;
    }

    const base = img.abs.replace(IMAGE_EXT, "");
    const webpUrl = img.url.replace(IMAGE_EXT, ".webp");
    const ogUrl = img.url.replace(IMAGE_EXT, "-og.jpg");
    const size = fs.statSync(img.abs).size;
    before += size;

    let newSize = 0;
    if (!DRY) {
      if (onPage) {
        await sharp(img.abs)
          .rotate()
          .resize({ width: 1920, withoutEnlargement: true })
          .webp({ quality: 80 })
          .toFile(base + ".webp");
        newSize += fs.statSync(base + ".webp").size;
      }
      if (og) {
        await sharp(img.abs)
          .rotate()
          .resize({ width: 1200, withoutEnlargement: true })
          .flatten({ background: "#ffffff" })
          .jpeg({ quality: 82, mozjpeg: true })
          .toFile(base + "-og.jpg");
        newSize += fs.statSync(base + "-og.jpg").size;
      }

      for (const [file, text] of sources) {
        const updated = text
          .split("\n")
          .map((line) => {
            const target = OG_LINE.test(line) ? ogUrl : webpUrl;
            return variants.reduce((l, v) => l.split(v).join(v === img.url ? target : encodeURI(target)), line);
          })
          .join("\n");
        if (updated !== text) sources.set(file, updated);
      }
      fs.unlinkSync(img.abs);
    }
    after += newSize;
    console.log(`${DRY ? "[dry] " : ""}${img.url}  ${fmt(size)} -> ${newSize ? fmt(newSize) : "?"}${og ? "  (+og jpg)" : ""}`);
  }

  if (!DRY) {
    for (const [file, text] of sources) {
      if (text !== fs.readFileSync(file, "utf8")) fs.writeFileSync(file, text);
    }
  }

  if (unreferenced.length) {
    console.log("\nSkipped (no exact path reference found in src/):");
    unreferenced.forEach((u) => console.log("  " + u));
  }
  console.log(`\nTotal: ${fmt(before)} -> ${DRY ? "?" : fmt(after)}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
