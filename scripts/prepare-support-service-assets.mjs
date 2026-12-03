import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const source = path.join(root, "pics", "source", "support&service");
const output = path.join(root, "public", "pics", "support-service");

const serviceAssets = [
  ["purify & reclaim gas for sf6 reuse.png", "sf6-gas-purification-reuse-service.webp"],
  ["technical assitance.png", "sf6-technical-assistance.webp"],
  ["integrate a monitoring system.png", "sf6-monitoring-system-integration.webp"],
  ["rental equipment.png", "sf6-equipment-rental.webp"],
  ["OEM Custom Engineering.png", "sf6-oem-custom-engineering.webp"],
  ["Calibrate or Repair an instrument.png", "sf6-instrument-calibration-repair.webp"],
];
const processAssets = [
  ["SF6 Service Consultation.png", "sf6-service-consultation.webp"],
  ["Field Survey.png", "sf6-field-survey.webp"],
  ["Service Preparation.png", "sf6-service-preparation.webp"],
  ["SF6 Gas Handling.png", "sf6-gas-handling.webp"],
  ["Verification & Reporting.png", "sf6-verification-reporting.webp"],
];

for (const [input, filename] of serviceAssets) {
  await fs.mkdir(path.join(output, "service-finder"), { recursive: true });
  await sharp(path.join(source, "Find the right service", input)).resize({ width: 480, withoutEnlargement: true }).webp({ quality: 84, effort: 5 }).toFile(path.join(output, "service-finder", filename));
}
for (const [input, filename] of processAssets) {
  await fs.mkdir(path.join(output, "process"), { recursive: true });
  await sharp(path.join(source, "service process", input)).resize({ width: 720, withoutEnlargement: true }).webp({ quality: 82, effort: 5 }).toFile(path.join(output, "process", filename));
}
await fs.mkdir(path.join(output, "field-experience"), { recursive: true });
for (let index = 1; index <= 15; index += 1) {
  await sharp(path.join(source, "Field Experience", `field experience${index}.png`)).resize({ width: 1000, withoutEnlargement: true }).webp({ quality: 80, effort: 5 }).toFile(path.join(output, "field-experience", `sf6-field-service-project-${index}.webp`));
}
console.log("Prepared Support & Service assets.");
