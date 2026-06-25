/* eslint-disable @typescript-eslint/no-require-imports */
// Generate PWA icons from SVG
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const svgPath = path.join(__dirname, "../public/icon.svg");
const svgBuffer = fs.readFileSync(svgPath);

const sizes = [
  { name: "icon-192.png", size: 192 },
  { name: "icon-512.png", size: 512 },
  { name: "apple-icon.png", size: 180 },
  { name: "favicon-32.png", size: 32 },
  { name: "favicon-16.png", size: 16 },
];

(async () => {
  for (const { name, size } of sizes) {
    const out = path.join(__dirname, "../public", name);
    await sharp(svgBuffer).resize(size, size).png().toFile(out);
    console.log(`✓ ${name} (${size}x${size})`);
  }
  const ico32 = await sharp(svgBuffer).resize(32, 32).png().toBuffer();
  fs.writeFileSync(path.join(__dirname, "../public/favicon.ico"), ico32);
  console.log("✓ favicon.ico");
})();
