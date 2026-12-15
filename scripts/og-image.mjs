/**
 * Composes the image that chat apps and social networks show next to a link:
 * the hero's promise beside a real notebook of the app, open on a tablet.
 * Writes src/app/opengraph-image.png (1200 by 630) and its description,
 * opengraph-image.alt.txt, which Next.js picks up by name. The description is
 * SHARE_IMAGE.alt in src/lib/site.ts; update it if the picture changes.
 *
 * Most people will see it about 300 px wide, so it carries one logo, one
 * sentence and one picture, and nothing smaller than 28 px.
 *
 * Playwright is not a dependency of the site. Install it anywhere, with its
 * Chromium, and say where it is:
 *
 *   PLAYWRIGHT=/path/to/node_modules/playwright node scripts/og-image.mjs
 *
 * Needs Node 22.18 or newer, which reads the TypeScript geometry directly,
 * sharp, which Next.js installs, and a network connection: Geist comes from
 * Google Fonts, the same source as the site's own (next/font/google). The
 * script stops if the font did not load, rather than draw a fallback face.
 */

import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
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
import { SHARE_IMAGE } from "../src/lib/site.ts";

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT ?? "playwright");

const WIDTH = 1200;
const HEIGHT = 630;
const root = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
const embed = async (path, type) =>
  `data:${type};base64,${(await readFile(root(path))).toString("base64")}`;

const GEIST = "https://fonts.googleapis.com/css2?family=Geist:wght@400..600&display=block";
const notebook = await embed("public/mockups/tablet-cuaderno.webp", "image/webp");

/** The logo, with the stroke weight the navigation uses at small sizes. */
function mark(weight) {
  const stroke = STROKE * weight;
  return `
    <svg viewBox="${MARK_BOX.x} ${MARK_BOX.y} ${MARK_BOX.width} ${MARK_BOX.height}" fill="none" stroke="#fff">
      <g stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">
        ${[...PAGE_LEFT, ...PAGE_RIGHT].map((d) => `<path d="${d}"/>`).join("")}
      </g>
      <g stroke-miterlimit="4">
        <path d="${STAR}" stroke-width="${stroke}"/>
        <path d="${SPARKLE_LEFT}" stroke-width="${STROKE_SPARKLE_LEFT * weight}"/>
        <path d="${SPARKLE_RIGHT}" stroke-width="${STROKE_SPARKLE_RIGHT * weight}"/>
      </g>
      ${DOTS.map((dot) => `<circle cx="${dot.cx}" cy="${dot.cy}" r="${dotRadius(dot, weight)}" fill="#fff" stroke="none"/>`).join("")}
    </svg>`;
}

/** A few stars, placed by hand around the words: x, y, radius, opacity. */
const SKY = [
  [452, 62, 1.6, 0.8], [566, 118, 1, 0.5], [38, 170, 1, 0.45], [512, 196, 1.2, 0.5],
  [596, 290, 1, 0.5], [30, 318, 1.5, 0.7], [560, 486, 1.5, 0.7], [430, 566, 1, 0.45],
  [586, 590, 1.1, 0.5], [34, 520, 1, 0.4], [720, 40, 1.2, 0.55], [884, 26, 1, 0.45],
  [1076, 58, 1.6, 0.75], [1166, 28, 1, 0.45], [330, 30, 1, 0.45], [206, 598, 1.3, 0.55],
];

const html = `<!doctype html>
<html lang="es">
<meta charset="utf-8">
<link rel="stylesheet" href="${GEIST}">
<style>
  * { box-sizing: border-box; margin: 0; }
  body {
    position: relative; width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden;
    background: #000; color: #fff; font-family: Geist; -webkit-font-smoothing: antialiased;
  }
  .sky { position: absolute; inset: 0; }
  .words { position: absolute; inset: 64px auto 64px 64px; display: flex; flex-direction: column; justify-content: space-between; }
  .logo { display: flex; align-items: center; gap: 12px; font-size: 36px; font-weight: 600; letter-spacing: -0.025em; }
  .logo svg { width: 64px; height: 64px; margin-left: -8px; }
  h1 { font-size: 76px; line-height: 1.08; font-weight: 600; letter-spacing: -0.035em; white-space: nowrap; }
  p { font-size: 30px; color: rgb(255 255 255 / 0.68); letter-spacing: -0.01em; }
  .tablet {
    position: absolute; left: 672px; top: 104px; width: 1000px; padding: 16px; border-radius: 36px;
    background: #181818;
    box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.14), 0 0 0 1px rgb(255 255 255 / 0.12),
      0 40px 96px -40px rgb(64 224 208 / 0.14);
  }
  .tablet img { display: block; width: 100%; border-radius: 20px; }
</style>
<svg class="sky" viewBox="0 0 ${WIDTH} ${HEIGHT}" fill="#fff">
  ${SKY.map(([x, y, r, opacity]) => `<circle cx="${x}" cy="${y}" r="${r}" opacity="${opacity}"/>`).join("")}
</svg>
<div class="words">
  <div class="logo">${mark(1.9)}Stars Alike</div>
  <h1>El cuaderno<br>que vas a querer<br>abrir cada día.</h1>
  <p>App de notas para Android</p>
</div>
<div class="tablet"><img src="${notebook}" alt=""></div>
</html>`;

const browser = await chromium.launch();
try {
  // Drawn at twice the size and scaled down, for clean type and edges.
  const page = await browser.newPage({
    viewport: { width: WIDTH, height: HEIGHT },
    deviceScaleFactor: 2,
  });
  await page.setContent(html, { waitUntil: "networkidle" });
  // fonts.check() also passes when no Geist face exists at all, so look for
  // a loaded face by name instead.
  const loaded = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].some(
      (face) => face.family.replaceAll('"', "") === "Geist" && face.status === "loaded",
    );
  });
  if (!loaded) throw new Error(`Geist did not load from ${GEIST}; check the connection.`);
  const drawing = await page.screenshot();
  const file = root("src/app/opengraph-image.png");
  const { size } = await sharp(drawing)
    .resize(WIDTH, HEIGHT, { kernel: "lanczos3" })
    // 256 dithered colors look the same here and stay far under the size at
    // which some chat apps stop showing a preview.
    .png({ palette: true, colours: 256, dither: 1, effort: 10, compressionLevel: 9 })
    .toFile(file);
  await writeFile(root("src/app/opengraph-image.alt.txt"), SHARE_IMAGE.alt);
  console.log(`Wrote src/app/opengraph-image.png, ${Math.round(size / 1024)} KB, and its alt text`);
} finally {
  await browser.close();
}
