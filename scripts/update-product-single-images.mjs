import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require(path.join(process.cwd(), "node_modules", ".pnpm", "node_modules", "sharp"));

const root = process.cwd();
const sourceRoot =
  process.env.PRODUCT_SINGLE_SOURCE_DIR ||
  String.raw`\\ds920\temp\lee的分享\sf6solution素材\Product Single`;
const imageRoot = path.join(root, "public", "pics", "products", "single");
const dataPath = path.join(root, "data", "product-singles.json");

function slugify(value) {
  return value
    .toLowerCase()
    .replaceAll("₆", "6")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function valueAfter(lines, label) {
  const line = lines.find((item) => item.startsWith(`${label}:`));
  return line ? line.slice(label.length + 1).trim() : "";
}

function extractTrailingNumber(filename) {
  const base = path.basename(filename, path.extname(filename)).trim();
  const match = base.match(/(\d+)$/);
  return match ? Number.parseInt(match[1], 10) : 0;
}

const raw = await fs.readFile(dataPath, "utf8");
const products = JSON.parse(raw);

let totalImages = 0;

for (const product of products) {
  const folderPath = path.join(sourceRoot, product.folder);
  const entries = await fs.readdir(folderPath, { withFileTypes: true });

  const txtEntry = entries.find(
    (entry) => entry.isFile() && entry.name.toLowerCase().endsWith(".txt")
  );

  let txtModel = product.model;
  let txtProductName = product.name;
  if (txtEntry) {
    const txtContent = await fs.readFile(path.join(folderPath, txtEntry.name), "utf8");
    const lines = txtContent.split(/\r?\n/).map((line) => line.trim());
    const parsedModel = valueAfter(lines, "Model Name");
    const parsedName = valueAfter(lines, "Product Name");
    if (parsedModel) txtModel = parsedModel;
    if (parsedName) txtProductName = parsedName;
  }

  const imageBaseName = slugify(`${txtModel} ${txtProductName}`);

  const imageFiles = entries
    .filter((entry) => entry.isFile() && /\.(png|jpe?g|webp)$/i.test(entry.name))
    .map((entry) => entry.name)
    .sort((a, b) => {
      const numA = extractTrailingNumber(a);
      const numB = extractTrailingNumber(b);
      if (numA !== numB) return numA - numB;
      return a.localeCompare(b, undefined, { numeric: true });
    });

  if (imageFiles.length === 0) {
    console.warn(`WARNING: No images found for ${txtModel} (${folderPath})`);
    continue;
  }

  const outputDir = path.join(imageRoot, product.slug);
  await fs.rm(outputDir, { recursive: true, force: true });
  await fs.mkdir(outputDir, { recursive: true });

  const updatedImages = [];
  for (let index = 0; index < imageFiles.length; index += 1) {
    const srcName = imageFiles[index];
    const srcPath = path.join(folderPath, srcName);
    const outName = `${imageBaseName}-${index + 1}.webp`;
    const outPath = path.join(outputDir, outName);

    await sharp(srcPath)
      .resize({ width: 1400, withoutEnlargement: true })
      .webp({ quality: 88, alphaQuality: 100, effort: 5 })
      .toFile(outPath);

    updatedImages.push(`/pics/products/single/${product.slug}/${outName}`);
    totalImages += 1;
  }

  product.images = updatedImages;
  console.log(
    `${txtModel} | ${txtProductName} => ${updatedImages.length} WebP (${imageBaseName}-1..${updatedImages.length}.webp)`
  );
}

await fs.writeFile(dataPath, `${JSON.stringify(products, null, 2)}\n`, "utf8");
console.log(`Updated ${products.length} products with ${totalImages} ordered WebP images.`);
