const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "..", "out");

/** Static asset folders copied from public/ — not app routes. */
const ASSET_DIRS = new Set([
  "blog-assets",
  "ssw-gallery",
  "brand",
  "careers",
  "education",
  "heroes",
  "icons",
  "japan",
  "kawaii",
  "location",
  "teachers",
  "visa",
  "video",
  "_next",
  "_not-found",
]);

function ensureFlatHtml(dir, urlPrefix = "") {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || ASSET_DIRS.has(entry.name)) continue;

    const fullDir = path.join(dir, entry.name);
    const indexHtml = path.join(fullDir, "index.html");
    if (!fs.existsSync(indexHtml)) continue;

    const route = urlPrefix ? `${urlPrefix}/${entry.name}` : entry.name;
    const flatHtml = path.join(OUT, `${route}.html`);

    fs.copyFileSync(indexHtml, flatHtml);
    ensureFlatHtml(fullDir, route);
  }
}

if (!fs.existsSync(OUT)) {
  console.error("postbuild-static: out/ not found — run next build first");
  process.exit(1);
}

ensureFlatHtml(OUT);
console.log("postbuild-static: flat .html fallbacks created for route directories");
