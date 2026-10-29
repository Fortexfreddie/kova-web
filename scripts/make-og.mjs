/**
 * Builds the generic 1200x630 social preview image used by the landing page
 * and the share links. Run with `pnpm og:image` after changing the source
 * photo, logo or copy.
 */
import { readFile } from "node:fs/promises";

import sharp from "sharp";

const WIDTH = 1200;
const HEIGHT = 630;

const overlay = Buffer.from(`
  <svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
    <defs>
      <linearGradient id="wash" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#072f10" stop-opacity="0.96"/>
        <stop offset="0.42" stop-color="#072f10" stop-opacity="0.86"/>
        <stop offset="0.7" stop-color="#072f10" stop-opacity="0.42"/>
        <stop offset="1" stop-color="#072f10" stop-opacity="0.1"/>
      </linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#072f10" stop-opacity="0"/>
        <stop offset="1" stop-color="#072f10" stop-opacity="0.55"/>
      </linearGradient>
    </defs>

    <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#wash)"/>
    <rect y="${HEIGHT - 180}" width="${WIDTH}" height="180" fill="url(#floor)"/>

    <text x="64" y="300" fill="#ffffff" font-family="Arial, Helvetica, sans-serif"
      font-size="56" font-weight="800" letter-spacing="-1.6">
      Everything you need
    </text>
    <text x="64" y="368" fill="#ffffff" font-family="Arial, Helvetica, sans-serif"
      font-size="56" font-weight="800" letter-spacing="-1.6">
      around campus,
    </text>
    <text x="64" y="436" fill="#ffffff" font-family="Arial, Helvetica, sans-serif"
      font-size="56" font-weight="800" letter-spacing="-1.6">
      in one place.
    </text>

    <text x="64" y="566" fill="#f7f8f9" fill-opacity="0.72"
      font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="600">
      kovadml.com
    </text>
  </svg>
`);

// Use the current nav/footer wordmark, turned white the same way the footer
// does with `filter: brightness(0) invert(1)`.
const logo = await readFile("public/brand/kova-logo-main.svg");
const { data, info } = await sharp(logo, { density: 320 })
  .resize({ width: 180 })
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

for (let i = 0; i < data.length; i += 4) {
  data[i] = 255;
  data[i + 1] = 255;
  data[i + 2] = 255;
}

const logoLayer = await sharp(data, { raw: info }).png().toBuffer();

await sharp("public/assets/images/community-1100.webp")
  .resize(WIDTH, HEIGHT, { fit: "cover", position: "centre" })
  .composite([
    { input: overlay, top: 0, left: 0 },
    { input: logoLayer, top: 54, left: 64 },
  ])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile("public/og.jpg");

console.log("Wrote public/og.jpg");
