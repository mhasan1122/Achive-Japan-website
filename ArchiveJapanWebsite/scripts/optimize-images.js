const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const PUBLIC_DIR = path.join(__dirname, "..", "public");

// Simple recursive directory walker
function getFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getFiles(filePath));
    } else {
      results.push(filePath);
    }
  });
  return results;
}

function formatBytes(bytes, decimals = 2) {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
}

async function optimizeImage(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext !== ".jpg" && ext !== ".jpeg" && ext !== ".png") {
    return null; // Skip non-images or other formats (SVG, WebP, etc.)
  }

  const originalSize = fs.statSync(filePath).size;
  // If it's already tiny (less than 50KB), skip it to save time
  if (originalSize < 50 * 1024) {
    return null;
  }

  const tempPath = `${filePath}.tmp`;

  try {
    const image = sharp(filePath);
    const metadata = await image.metadata();

    const { width, height } = metadata;
    if (!width) return null;

    let pipeline = sharp(filePath);

    // Limit maximum dimension to 1920px for layouts, preserving aspect ratio
    if (width > 1920) {
      pipeline = pipeline.resize({ width: 1920, withoutEnlargement: true });
    }

    // Format specific optimizations
    if (ext === ".jpg" || ext === ".jpeg") {
      pipeline = pipeline.jpeg({
        quality: 80,
        progressive: true,
        mozjpeg: true
      });
    } else if (ext === ".png") {
      pipeline = pipeline.png({
        quality: 80,
        compressionLevel: 9,
        palette: true
      });
    }

    await pipeline.toFile(tempPath);

    const optimizedSize = fs.statSync(tempPath).size;

    if (optimizedSize < originalSize) {
      // Overwrite the original file
      fs.renameSync(tempPath, filePath);
      const relativePath = path.relative(PUBLIC_DIR, filePath);
      const savedBytes = originalSize - optimizedSize;
      console.log(
        `✓ Optimized: ${relativePath}\n` +
        `  Original:  ${formatBytes(originalSize)}\n` +
        `  Optimized: ${formatBytes(optimizedSize)} (-${((savedBytes / originalSize) * 100).toFixed(1)}%)\n`
      );
      return { originalSize, optimizedSize, savedBytes };
    } else {
      // If optimized version is somehow larger, discard it
      if (fs.existsSync(tempPath)) {
        fs.unlinkSync(tempPath);
      }
      return null;
    }
  } catch (err) {
    console.error(`✗ Error processing ${path.relative(PUBLIC_DIR, filePath)}:`, err.message);
    if (fs.existsSync(tempPath)) {
      fs.unlinkSync(tempPath);
    }
    return null;
  }
}

async function main() {
  console.log("Starting image optimization in public/...\n");
  const files = getFiles(PUBLIC_DIR);
  
  let totalOriginal = 0;
  let totalOptimized = 0;
  let totalSaved = 0;
  let count = 0;

  for (const file of files) {
    const result = await optimizeImage(file);
    if (result) {
      totalOriginal += result.originalSize;
      totalOptimized += result.optimizedSize;
      totalSaved += result.savedBytes;
      count++;
    }
  }

  console.log("-------------------------------------------");
  console.log(`Optimization complete!`);
  console.log(`Processed ${count} images.`);
  if (count > 0) {
    console.log(`Total Original Size:  ${formatBytes(totalOriginal)}`);
    console.log(`Total Optimized Size: ${formatBytes(totalOptimized)}`);
    console.log(`Total Space Saved:    ${formatBytes(totalSaved)} (-${((totalSaved / totalOriginal) * 100).toFixed(1)}%)`);
  } else {
    console.log("No images were optimized (all images were already fully optimized).");
  }
}

main();
