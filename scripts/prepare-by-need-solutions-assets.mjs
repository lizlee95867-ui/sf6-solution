import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require(path.join(process.cwd(), "node_modules", ".pnpm", "node_modules", "sharp"));

const sourceRoot =
  process.env.BY_NEED_SOURCE_DIR ||
  String.raw`\\ds920\temp\lee的分享\sf6solution素材\solution\by need`;
const outputRoot = path.join(process.cwd(), "public", "pics", "solutions");

const jobs = [
  // 1. Underground GIS
  {
    slug: "underground-gis",
    folder: "underground GIS",
    files: [
      { input: "underground substations solution banner.jpg", output: "underground-substation-solution-banner.webp", width: 1920, quality: 84 },
      { input: "underground substations solution challenges.jpg", output: "underground-substation-solution-challenges.webp", width: 1600, quality: 84 },
      { input: "underground substations Integrated solution.png", output: "underground-gis-integrated-solution.webp", width: 1600, quality: 86 },
      { input: path.join("underground substations solution apply", "underground GIS solution apply.png"), output: "underground-gis-solution-apply-1.webp", width: 1200, quality: 82 },
      { input: path.join("underground substations solution apply", "underground GIS solution apply2.png"), output: "underground-gis-solution-apply-2.webp", width: 1200, quality: 82 },
      { input: path.join("underground substations solution apply", "underground GIS solution apply3.png"), output: "underground-gis-solution-apply-3.webp", width: 1200, quality: 82 },
      { input: path.join("underground substations solution apply", "underground GIS solution apply4.png"), output: "underground-gis-solution-apply-4.webp", width: 1200, quality: 82 },
    ],
  },
  // 2. Offshore Substations
  {
    slug: "offshore-substations",
    folder: "Offshore substations solution",
    files: [
      { input: "Offshore substations solution banner.jpg", output: "offshore-substation-solution-banner.webp", width: 1920, quality: 84 },
      { input: "Offshore substations  challenges.jpg", output: "offshore-substation-solution-challenges.webp", width: 1600, quality: 84 },
      { input: "Offshore substations integrated solution.png", output: "offshore-wind-integrated-solution.webp", width: 1600, quality: 86 },
      { input: path.join("Offshore substations solution apply", "offshore substation solution apply.png"), output: "offshore-substation-solution-apply-1.webp", width: 1200, quality: 82 },
      { input: path.join("Offshore substations solution apply", "offshore substation solution apply1.png"), output: "offshore-substation-solution-apply-2.webp", width: 1200, quality: 82 },
      { input: path.join("Offshore substations solution apply", "offshore substation solution apply2.png"), output: "offshore-substation-solution-apply-3.webp", width: 1200, quality: 82 },
      { input: path.join("Offshore substations solution apply", "offshore substation solution apply3.png"), output: "offshore-substation-solution-apply-4.webp", width: 1200, quality: 82 },
    ],
  },
  // 3. Cold-Climate Substations
  {
    slug: "cold-climate-substations",
    folder: "cold-climate substations solution",
    files: [
      { input: "cold-climate substations solution banner.jpg", output: "cold-climate-substation-solution-banner.webp", width: 1920, quality: 84 },
      { input: "cold-climate substations solution challenges.jpg", output: "cold-climate-substation-solution-challenges.webp", width: 1600, quality: 84 },
      { input: "integrated solution for substations in cold regions.jpg", output: "cold-climate-substation-integrated-solution.webp", width: 1600, quality: 86 },
      { input: path.join("cold-climate substations solution apply", "cold-climate substation solution apply.png"), output: "cold-climate-substation-solution-apply-1.webp", width: 1200, quality: 82 },
      { input: path.join("cold-climate substations solution apply", "cold-climate substation solution apply1.png"), output: "cold-climate-substation-solution-apply-2.webp", width: 1200, quality: 82 },
      { input: path.join("cold-climate substations solution apply", "cold-climate substation solution apply2.png"), output: "cold-climate-substation-solution-apply-3.webp", width: 1200, quality: 82 },
      { input: path.join("cold-climate substations solution apply", "cold-climate substation solution apply3.png"), output: "cold-climate-substation-solution-apply-4.webp", width: 1200, quality: 82 },
    ],
  },
  // 4. SF6 Cylinder Storage
  {
    slug: "sf6-cylinder-storage",
    folder: "SF6 Cylinder Storage Solution",
    files: [
      { input: "SF6 Cylinder Storage Solution banner.jpg", output: "sf6-cylinder-storage-solution-banner.webp", width: 1920, quality: 84 },
      { input: "SF6 Cylinder Storage Solution challenges.jpg", output: "sf6-cylinder-storage-solution-challenges.webp", width: 1600, quality: 84 },
      { input: "integrated solution for sf6 cylinder storage.jpg", output: "sf6-cylinder-storage-integrated-solution.webp", width: 1600, quality: 86 },
      { input: path.join("SF6 Cylinder Storage Solution apply", "SF6 Cylinder Storage Solution apply1.png"), output: "sf6-cylinder-storage-solution-apply-1.webp", width: 1200, quality: 82 },
      { input: path.join("SF6 Cylinder Storage Solution apply", "SF6 Cylinder Storage Solution apply2.png"), output: "sf6-cylinder-storage-solution-apply-2.webp", width: 1200, quality: 82 },
      { input: path.join("SF6 Cylinder Storage Solution apply", "SF6 Cylinder Storage Solution apply3.png"), output: "sf6-cylinder-storage-solution-apply-3.webp", width: 1200, quality: 82 },
      { input: path.join("SF6 Cylinder Storage Solution apply", "SF6 Cylinder Storage Solution apply4.png"), output: "sf6-cylinder-storage-solution-apply-4.webp", width: 1200, quality: 82 },
    ],
  },
];

let count = 0;
for (const job of jobs) {
  const outDir = path.join(outputRoot, job.slug);
  await fs.rm(outDir, { recursive: true, force: true });
  await fs.mkdir(outDir, { recursive: true });
  for (const file of job.files) {
    const inputPath = path.join(sourceRoot, job.folder, file.input);
    const outputPath = path.join(outDir, file.output);
    const info = await sharp(inputPath)
      .resize({ width: file.width, withoutEnlargement: true })
      .webp({ quality: file.quality, effort: 5 })
      .toFile(outputPath);
    count += 1;
    console.log(`${job.slug}/${file.output}: ${info.width}x${info.height} (${Math.round(info.size / 1024)} KB)`);
  }
}

console.log(`Prepared ${count} WebP assets across ${jobs.length} By Need solutions.`);
