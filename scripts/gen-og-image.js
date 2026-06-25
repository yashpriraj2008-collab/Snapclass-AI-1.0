/* eslint-disable @typescript-eslint/no-require-imports */
// Generate OG image (1200x630) for social sharing
const sharp = require("sharp");
const path = require("path");

const width = 1200;
const height = 630;

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#064e3b"/>
      <stop offset="50%" stop-color="#047857"/>
      <stop offset="100%" stop-color="#0a0a0a"/>
    </linearGradient>
    <radialGradient id="glow1" cx="0.2" cy="0.2" r="0.5">
      <stop offset="0%" stop-color="#10b981" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#10b981" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="0.9" cy="0.8" r="0.4">
      <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#fbbf24" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="${width}" height="${height}" fill="url(#bg)"/>
  <rect width="${width}" height="${height}" fill="url(#glow1)"/>
  <rect width="${width}" height="${height}" fill="url(#glow2)"/>

  <g opacity="0.06" stroke="#ffffff" stroke-width="1">
    ${Array.from({ length: 18 }, (_, i) => `<line x1="${i * 67}" y1="0" x2="${i * 67}" y2="${height}"/>`).join("")}
    ${Array.from({ length: 10 }, (_, i) => `<line x1="0" y1="${i * 67}" x2="${width}" y2="${i * 67}"/>`).join("")}
  </g>

  <g transform="translate(80, 80)">
    <rect width="56" height="56" rx="14" fill="#10b981"/>
    <g fill="#ffffff" transform="translate(10, 12) scale(1.5)">
      <path d="M12 4 L24 10 L12 16 L0 10 Z"/>
      <path d="M4 12 L4 18 C4 20 8 22 12 22 C16 22 20 20 20 18 L20 12 L16 14 L16 18 C16 18.5 14 19 12 19 C10 19 8 18.5 8 18 L8 14 Z"/>
    </g>
    <text x="80" y="38" font-family="Inter, system-ui, sans-serif" font-size="24" font-weight="600" fill="#ffffff">SnapClass AI</text>
  </g>

  <text x="80" y="280" font-family="Inter, system-ui, sans-serif" font-size="68" font-weight="700" fill="#ffffff">The modern OS for</text>
  <text x="80" y="360" font-family="Inter, system-ui, sans-serif" font-size="68" font-weight="700" fill="#10b981">schools &amp; coaching</text>
  <text x="80" y="430" font-family="Inter, system-ui, sans-serif" font-size="28" font-weight="400" fill="#a3a3a3">AI attendance · Real-time dashboards · Multi-tenant billing</text>

  <g transform="translate(80, 510)" font-family="Inter, system-ui, sans-serif">
    <text x="0" y="0" font-size="32" font-weight="700" fill="#10b981">142+</text>
    <text x="0" y="28" font-size="14" font-weight="500" fill="#a3a3a3">Institutes</text>

    <text x="180" y="0" font-size="32" font-weight="700" fill="#10b981">18.4K</text>
    <text x="180" y="28" font-size="14" font-weight="500" fill="#a3a3a3">Active students</text>

    <text x="380" y="0" font-size="32" font-weight="700" fill="#10b981">99.2%</text>
    <text x="380" y="28" font-size="14" font-weight="500" fill="#a3a3a3">AI accuracy</text>

    <text x="580" y="0" font-size="32" font-weight="700" fill="#10b981">4.9/5</text>
    <text x="580" y="28" font-size="14" font-weight="500" fill="#a3a3a3">Customer rating</text>
  </g>

  <text x="1120" y="580" font-family="Inter, system-ui, sans-serif" font-size="18" font-weight="500" fill="#737373" text-anchor="end">snapclass.ai</text>
</svg>
`;

(async () => {
  const out = path.join(__dirname, "../public/og-image.png");
  await sharp(Buffer.from(svg)).png().toFile(out);
  console.log(`✓ og-image.png (${width}x${height})`);
})();
