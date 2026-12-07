import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require(path.join(process.cwd(), "node_modules", ".pnpm", "node_modules", "sharp"));

const logoSourcePath =
  process.env.LOGO_SOURCE_PATH ||
  String.raw`\\ds920\temp\lee的分享\sf6solution素材\logo.png`;
const iconSourcePath =
  process.env.ICON_SOURCE_PATH ||
  String.raw`\\ds920\temp\lee的分享\sf6solution素材\front icon.png`;
const root = process.cwd();

function buildIcoFromPngBuffers(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);

  const dirBuffers = [];
  let offset = 6 + entries.length * 16;
  for (const entry of entries) {
    const dir = Buffer.alloc(16);
    dir.writeUInt8(entry.size >= 256 ? 0 : entry.size, 0);
    dir.writeUInt8(entry.size >= 256 ? 0 : entry.size, 1);
    dir.writeUInt8(0, 2);
    dir.writeUInt8(0, 3);
    dir.writeUInt16LE(1, 4);
    dir.writeUInt16LE(32, 6);
    dir.writeUInt32LE(entry.buffer.length, 8);
    dir.writeUInt32LE(offset, 12);
    dirBuffers.push(dir);
    offset += entry.buffer.length;
  }

  return Buffer.concat([header, ...dirBuffers, ...entries.map((e) => e.buffer)]);
}

// 1. Site logo from logo.png
const trimmedLogo = await sharp(logoSourcePath)
  .trim({ threshold: 20 })
  .png()
  .toBuffer({ resolveWithObject: true });

const logoInfo = await sharp(trimmedLogo.data)
  .resize({ height: 180, withoutEnlargement: true })
  .png({ compressionLevel: 9 })
  .toFile(path.join(root, "public", "logo.png"));
console.log("public/logo.png:", logoInfo.width, "x", logoInfo.height);

// 2. Front icon / favicon from front icon.png
const trimmedIcon = await sharp(iconSourcePath)
  .trim({ threshold: 20 })
  .png()
  .toBuffer({ resolveWithObject: true });
console.log("Trimmed front icon:", trimmedIcon.info.width, "x", trimmedIcon.info.height);

async function makeSquareIcon(size, padRatio = 0.06) {
  const inner = Math.max(12, Math.round(size * (1 - padRatio * 2)));
  const resized = await sharp(trimmedIcon.data)
    .resize(inner, inner, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .png()
    .toBuffer();

  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: { r: 255, g: 255, b: 255, alpha: 1 },
    },
  })
    .composite([{ input: resized, gravity: "center" }])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

const icon192 = await makeSquareIcon(192, 0.06);
await fs.writeFile(path.join(root, "app", "icon.png"), icon192);
await fs.writeFile(path.join(root, "public", "front-icon.png"), icon192);
console.log("app/icon.png & public/front-icon.png: 192x192");

const apple180 = await makeSquareIcon(180, 0.06);
await fs.writeFile(path.join(root, "app", "apple-icon.png"), apple180);
console.log("app/apple-icon.png: 180x180");

const ico16 = await makeSquareIcon(16, 0.04);
const ico32 = await makeSquareIcon(32, 0.05);
const ico48 = await makeSquareIcon(48, 0.06);
const icoBuf = buildIcoFromPngBuffers([
  { size: 16, buffer: ico16 },
  { size: 32, buffer: ico32 },
  { size: 48, buffer: ico48 },
]);
await fs.writeFile(path.join(root, "app", "favicon.ico"), icoBuf);
await fs.writeFile(path.join(root, "public", "favicon.ico"), icoBuf);
console.log("app/favicon.ico & public/favicon.ico written (" + icoBuf.length + " bytes)");
