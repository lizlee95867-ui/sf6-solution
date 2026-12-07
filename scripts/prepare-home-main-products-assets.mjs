import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require(path.join(process.cwd(), "node_modules", ".pnpm", "node_modules", "sharp"));

const sourceDir =
  process.env.HOME_SOURCE_DIR ||
  String.raw`\\ds920\temp\lee的分享\sf6solution素材\home`;
const outputDir = path.join(process.cwd(), "public", "pics", "home");

const assets = [
  {
    input: "SF6 Free-emission Analyzer.png",
    output: "la913-sf6-gas-analyzer-with-pump-back-system.webp",
  },
  {
    input: "SF6 Leak Detector.png",
    output: "ll32-sf6-infrared-leak-detector.webp",
  },
  {
    input: "SF6 Purification System.png",
    output: "lt300j-sf6-recovery-and-rectification-system.webp",
  },
];

await fs.mkdir(outputDir, { recursive: true });

for (const asset of assets) {
  const info = await sharp(path.join(sourceDir, asset.input))
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 86, effort: 5 })
    .toFile(path.join(outputDir, asset.output));
  console.log(`${asset.output}: ${info.width}x${info.height} (${Math.round(info.size / 1024)} KB)`);
}

console.log("Prepared Home main products assets.");
