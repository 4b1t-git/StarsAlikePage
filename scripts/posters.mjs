/**
 * Captures the still posters that stand in for the live device renders when
 * JavaScript is off (or before the renders mount):
 *
 *   public/mockups/constellation-poster.webp   Benefits, the tablet constellation
 *   public/mockups/showcase-tablet-poster.webp Showcase, tablet on Inicio
 *   public/mockups/showcase-phone-poster.webp  Showcase and hero, phone on Inicio
 *
 * Each one is the live render, in its default look (Inicio, Cosmos, Turquesa),
 * photographed from a running copy of the site with motion reduced. Run it
 * after changing a render so the posters match it.
 *
 * Playwright is not a dependency of the site. Install it anywhere, with its
 * Chromium, and say where it is. Start the site first (npm run dev):
 *
 *   PLAYWRIGHT=/path/to/node_modules/playwright node scripts/posters.mjs [url]
 *
 * The url defaults to http://localhost:3000/. Set OUT to write somewhere other
 * than public/mockups, for example to compare before replacing.
 */

import { mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT ?? "playwright");

const URL_TO_SHOOT = process.argv[2] ?? "http://localhost:3000/";
const OUT = process.env.OUT ?? fileURLToPath(new URL("../public/mockups/", import.meta.url));

/** What to photograph, and the size the file keeps (twice its largest use). */
const POSTERS = [
  {
    file: "constellation-poster.webp",
    section: "#funciones",
    // The constellation scene, not the editor scene above it. Only the graph:
    // the page draws the navigation rail over the poster itself.
    screen: '[role="img"][aria-label^="Tu constelación"] .device-render',
    hide: ".device-render > :not(:first-child)",
    width: 1280,
    height: 800,
  },
  {
    file: "showcase-tablet-poster.webp",
    section: "#personalizacion",
    screen: '[role="img"] [style*="aspect-ratio"] >> nth=0',
    width: 1600,
    height: 1000,
  },
  {
    file: "showcase-phone-poster.webp",
    section: "#personalizacion",
    screen: '[role="img"] [style*="aspect-ratio"] >> nth=1',
    // Also the hero's phone, which is larger than the showcase's.
    width: 720,
    height: 1616,
  },
];

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
  });
  await page.goto(URL_TO_SHOOT, { waitUntil: "networkidle" });
  // The `[[` key caps overlap the constellation's frame, not its screen, but
  // their shadow reaches in.
  await page.addStyleTag({ content: ".shadow-key { visibility: hidden !important; }" });

  for (const poster of POSTERS) {
    const screen = page.locator(`${poster.section} ${poster.screen}`).first();
    await screen.scrollIntoViewIfNeeded();
    // Let the lazy render mount, load its covers and draw its sky.
    await page.waitForTimeout(2500);
    const hidden = poster.hide
      ? await page.addStyleTag({
          content: `${poster.section} ${poster.hide} { visibility: hidden !important; }`,
        })
      : null;
    const shot = await screen.screenshot();
    await hidden?.evaluate((tag) => tag.remove());
    const { size } = await sharp(shot)
      .resize(poster.width, poster.height, { fit: "cover", kernel: "lanczos3" })
      .webp({ quality: 82, effort: 6 })
      .toFile(`${OUT}/${poster.file}`);
    console.log(`Wrote ${poster.file}, ${Math.round(size / 1024)} KB`);
  }
} finally {
  await browser.close();
}
