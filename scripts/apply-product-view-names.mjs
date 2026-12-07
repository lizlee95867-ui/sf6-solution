import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const dataPath = path.join(root, "data", "product-singles.json");
const publicDir = path.join(root, "public");

const viewLabelsByModel = {
  LA912: ["Front View", "Front-Right Angle View", "Front-Left Angle View"],
  LA913: [
    "Open Case Three-Quarter View",
    "Open Case Left-Angle View",
    "Open Case Front View",
    "Closed Trolley Case View",
  ],
  LA915: [
    "Front-Right Angle View",
    "Side Port View",
    "Front Panel View",
    "Front Stand-Tilted View",
  ],
  "LK JFP": [
    "Pressure Regulator Assembly View",
    "High-Pressure Filling Hose View",
  ],
  LL31: [
    "Front View",
    "Front-Left Angle View",
    "Three-Quarter Angle View",
    "Bottom-Up Perspective View",
  ],
  LL32: [
    "Three-Quarter Front View",
    "Front View",
    "Rear View",
    "Left-Side Profile View",
    "Right-Side Profile View",
  ],
  LL33: [
    "Front View",
    "Front-Right Angle View",
    "Front-Left Angle View",
    "Side Profile View",
  ],
  LL34: ["Front View", "Front-Left Angle View", "Front-Right Angle View"],
  LR051: [
    "Front-Left Three-Quarter View",
    "Front Control Panel View",
    "Left Side View",
    "Rear View",
    "Right Side View",
  ],
  LR151: [
    "Front-Right Three-Quarter View",
    "Right Side View",
    "Front Control Panel View",
    "Left Side View",
  ],
  LR391: [
    "Front-Left Three-Quarter View",
    "Rear-Left Three-Quarter View",
    "Right Side View",
    "Front Control Panel View",
    "Front-Right Three-Quarter View",
  ],
  LT101J: [
    "Full System Front-Left View",
    "Full System Front View",
    "Full System Right-Angle View",
    "Full System Three-Quarter View",
  ],
  LT300J: [
    "Front-Left Three-Quarter View",
    "Right End View",
    "Left End View",
    "Front Side View",
    "Rear Side View",
  ],
  LT1000: [
    "Left Three-Quarter View",
    "Side Profile View",
    "Front-Left Three-Quarter View",
    "Rear-Left Three-Quarter View",
  ],
  LT1001: [
    "Side Deployed View",
    "Rear Three-Quarter Deployed View",
    "Front-Left Deployed View",
    "Full Profile View",
  ],
};

function slugify(value) {
  return value
    .toLowerCase()
    .replaceAll("₆", "6")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const products = JSON.parse(await fs.readFile(dataPath, "utf8"));
let renamedCount = 0;

for (const product of products) {
  const labels = viewLabelsByModel[product.model];
  if (!labels || labels.length !== product.images.length) {
    throw new Error(
      `Label count mismatch for ${product.model}: expected ${product.images.length}, got ${labels?.length ?? 0}`
    );
  }

  const baseName = slugify(`${product.model} ${product.name}`);
  const folderRel = `/pics/products/single/${product.slug}`;
  const folderAbs = path.join(publicDir, "pics", "products", "single", product.slug);

  // Stage to temp names first to avoid any collision during renames
  const staged = [];
  for (let i = 0; i < product.images.length; i += 1) {
    const oldAbs = path.join(publicDir, product.images[i].replace(/^\//, ""));
    const tmpAbs = path.join(folderAbs, `__tmp_${i}.webp`);
    await fs.rename(oldAbs, tmpAbs);
    staged.push(tmpAbs);
  }

  const nextImages = [];
  for (let i = 0; i < staged.length; i += 1) {
    const angleSlug = slugify(labels[i]);
    const finalName = `${baseName}-${angleSlug}.webp`;
    const finalAbs = path.join(folderAbs, finalName);
    await fs.rename(staged[i], finalAbs);
    nextImages.push(`${folderRel}/${finalName}`);
    renamedCount += 1;
  }

  product.images = nextImages;
  product.imageLabels = labels;
  console.log(`${product.model}: ${nextImages.length} views => [${labels.join(" | ")}]`);
}

await fs.writeFile(dataPath, `${JSON.stringify(products, null, 2)}\n`, "utf8");
console.log(`Renamed ${renamedCount} product WebP files with English camera-angle names.`);
