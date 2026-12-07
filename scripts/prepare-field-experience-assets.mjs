import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require(path.join(process.cwd(), "node_modules", ".pnpm", "node_modules", "sharp"));

const sourceDir =
  process.env.FIELD_EXPERIENCE_SOURCE_DIR ||
  String.raw`\\ds920\temp\lee的分享\sf6solution素材\support&service\Field Experience`;
const outputDir = path.join(process.cwd(), "public", "pics", "support-service", "field-experience");

const mapping = [
  ["±660 kV Converter Station Capacity Expansion and Upgrade Project.png", "660kv-converter-station-capacity-expansion-and-upgrade-project.webp"],
  ["±660 kV Converter Station maintenance.png", "660kv-converter-station-maintenance.webp"],
  ["±800kV converter substation maintenance.png", "800kv-converter-substation-maintenance.webp"],
  ["500kV Substation Overhaul.png", "500kv-substation-overhaul.webp"],
  ["Gas insulated substation maintenance.png", "gas-insulated-substation-maintenance.webp"],
  ["GIS rentenl and on-site maintenance.png", "gis-rental-and-on-site-maintenance.webp"],
  ["High-Voltage Substation Installation and Maintenance Site.png", "high-voltage-substation-installation-and-maintenance-site.webp"],
  ["Medium and High voltage Substation maintenance.png", "medium-and-high-voltage-substation-maintenance.webp"],
  ["Mobile SF6 Gas Recovery and Handling at High-Voltage Substation.png", "mobile-sf6-gas-recovery-and-handling-at-high-voltage-substation.webp"],
  ["on-site maintence using sf6 gas handling system.png", "on-site-maintenance-using-sf6-gas-handling-system.webp"],
  ["On-Site SF6 Gas Equipment Inspection and Maintenance.png", "on-site-sf6-gas-equipment-inspection-and-maintenance.webp"],
  ["On-Site SF6 Gas Handling and Equipment Connection.png", "on-site-sf6-gas-handling-and-equipment-connection.webp"],
  ["SF6 Gas Leak Detection on High-Voltage GIS Equipment.png", "sf6-gas-leak-detection-on-high-voltage-gis-equipment.webp"],
  ["skilled personnel check the leak situation of sf6 gas.png", "skilled-personnel-check-sf6-gas-leak-situation.webp"],
  ["skilled personnel recovered contaminated sf6 gas.png", "skilled-personnel-recovering-contaminated-sf6-gas.webp"],
];

await fs.rm(outputDir, { recursive: true, force: true });
await fs.mkdir(outputDir, { recursive: true });

for (const [input, output] of mapping) {
  const info = await sharp(path.join(sourceDir, input))
    .resize({ width: 1000, withoutEnlargement: true })
    .webp({ quality: 80, effort: 5 })
    .toFile(path.join(outputDir, output));
  console.log(`${output}: ${info.width}x${info.height} (${Math.round(info.size / 1024)} KB)`);
}

console.log(`Prepared ${mapping.length} renamed Field Experience WebP assets.`);
