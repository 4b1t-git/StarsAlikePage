/**
 * Draws every browser icon from the real Stars Alike mark (src/lib/brandMark.ts)
 * and writes them where Next.js picks them up by name:
 *
 *   src/app/icon.svg         browsers that take vectors, any size
 *   src/app/favicon.ico      16, 32 and 48 px, for everything else
 *   src/app/apple-icon.png   180 px, iOS home screen
 *
 * The full mark turns to mud below 48 px, so the small icons carry only its
 * rising star, with the same outline and a heavier stroke. The Apple icon has
 * room for the whole mark; iOS rounds its corners, so that file is square.
 *
 * Run it after changing the mark, and commit what it writes:
 *
 *   node scripts/brand-icons.mjs
 *
 * Needs Node 22.18 or newer, which reads the TypeScript geometry directly, and
 * sharp, which Next.js installs.
 */

import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import {
  DOTS,
  dotRadius,
  MARK_BOX,
  PAGE_LEFT,
  PAGE_RIGHT,
  SPARKLE_LEFT,
  SPARKLE_RIGHT,
  STAR,
  STROKE,
  STROKE_SPARKLE_LEFT,
  STROKE_SPARKLE_RIGHT,
} from "../src/lib/brandMark.ts";

const APP = fileURLToPath(new URL("../src/app/", import.meta.url));

/** The launcher icon's own background. */
const TILE = "#0B0B10";
const INK = "#FFFFFF";

/** Wraps a drawing in a square tile. `center` and `span` pick the region of the
 *  mark's canvas that fills it; `radius` is a share of the side. */
function tile(drawing, { center, span, radius }) {
  const origin = { x: center.x - span / 2, y: center.y - span / 2 };
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${origin.x} ${origin.y} ${span} ${span}">`,
    `<rect x="${origin.x}" y="${origin.y}" width="${span}" height="${span}" rx="${span * radius}" fill="${TILE}"/>`,
    drawing,
    "</svg>",
  ].join("");
}

function starIcon(stroke) {
  const star = `<path d="${STAR}" fill="none" stroke="${INK}" stroke-width="${stroke}" stroke-miterlimit="6"/>`;
  return tile(star, { center: { x: 215.5, y: 172.375 }, span: 236, radius: 0.22 });
}

function fullMarkIcon(weight) {
  const pages = [...PAGE_LEFT, ...PAGE_RIGHT].map((d) => `<path d="${d}"/>`).join("");
  const dots = DOTS.map(
    (dot) => `<circle cx="${dot.cx}" cy="${dot.cy}" r="${dotRadius(dot, weight)}" fill="${INK}"/>`,
  ).join("");
  const mark = [
    `<g fill="none" stroke="${INK}" stroke-width="${STROKE * weight}" stroke-linecap="round" stroke-linejoin="round">${pages}</g>`,
    `<g fill="none" stroke="${INK}" stroke-miterlimit="4">`,
    `<path d="${STAR}" stroke-width="${STROKE * weight}"/>`,
    `<path d="${SPARKLE_LEFT}" stroke-width="${STROKE_SPARKLE_LEFT * weight}"/>`,
    `<path d="${SPARKLE_RIGHT}" stroke-width="${STROKE_SPARKLE_RIGHT * weight}"/>`,
    "</g>",
    dots,
  ].join("");
  const center = {
    x: MARK_BOX.x + MARK_BOX.width / 2,
    y: MARK_BOX.y + MARK_BOX.height / 2,
  };
  return tile(mark, { center, span: 372, radius: 0 });
}

const png = (svg, size) =>
  // Rasterized well above the target and scaled down, for clean edges.
  sharp(Buffer.from(svg), { density: 300 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

/** Packs PNG images into one .ico file. */
function ico(images) {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(1, 2); // Type: icon.
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, index) => {
    const entry = 6 + index * 16;
    header.writeUInt8(size, entry);
    header.writeUInt8(size, entry + 1);
    header.writeUInt16LE(1, entry + 4); // Color planes.
    header.writeUInt16LE(32, entry + 6); // Bits per pixel.
    header.writeUInt32LE(data.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map((image) => image.data)]);
}

const star = starIcon(18);
const favicon = ico([
  { size: 16, data: await png(starIcon(21), 16) },
  { size: 32, data: await png(star, 32) },
  { size: 48, data: await png(star, 48) },
]);

await writeFile(`${APP}icon.svg`, `${star}\n`);
await writeFile(`${APP}favicon.ico`, favicon);
await writeFile(`${APP}apple-icon.png`, await png(fullMarkIcon(1.35), 180));

console.log("Wrote icon.svg, favicon.ico and apple-icon.png to src/app");
