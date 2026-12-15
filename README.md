# Stars Alike landing page

The marketing site for Stars Alike, the Android notes app: one page in Spanish
that shows the app and links to Google Play, plus the privacy policy
(`/privacidad`) and a 404 page. It is a fully static Next.js site with no
server, no analytics and no cookies.

Built with Next.js 16 (App Router, static export), React 19, Tailwind CSS 4
and TypeScript. This Next.js differs from older versions: read
`node_modules/next/dist/docs/` before using an API you have not used here.

## Commands

```sh
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # writes the static site to out/
```

The build downloads its fonts from Google Fonts (`next/font/google`), so it
needs a network connection.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site
and publishes `out/` to GitHub Pages. Two optional environment variables shape
the build:

- `NEXT_PUBLIC_SITE_URL`: the public address, used in metadata, the sitemap and
  `robots.txt`. Defaults to `https://starsalike.com`.
- `NEXT_PUBLIC_BASE_PATH`: a sub-directory to serve from, such as
  `/StarsAlikePage` on a project site. Empty by default. Files in `public/`
  that are referenced by hand go through `asset()` in `src/lib/assets.ts` so
  they follow it.

## Where things live

- Page copy: in each section, `src/components/sections/`, in page order in
  `src/app/page.tsx`. Site wide facts (title, description, Play Store link,
  support address, share image text) are in `src/lib/site.ts`, and
  `src/lib/metadata.ts` turns them into each page's metadata.
- FAQ: `src/lib/faq.ts`, the single source for the list and its structured
  data.
- Privacy policy: `src/lib/privacy.ts`. It is approved legal text, kept word
  for word: change it only when the policy changes, together with its date.
- Demo content: `src/lib/demoContent.ts` holds the one demo account that every
  device render shows (notebooks, pages, tags, dates). The renders themselves
  are in `src/components/mockups/` and the screenshots in `public/mockups/`.
- Design tokens, motion and the device render styles: `src/app/globals.css`.
  Shared building blocks are in `src/components/ui/` and `src/components/site/`.

## Generated images

These files are committed. Regenerate them when their source changes, check
the result, and commit it. The scripts need Node 22.18 or newer and `sharp`,
which Next.js installs. Two of them also need Playwright with its Chromium,
which is not a dependency of the site: install it anywhere and point
`PLAYWRIGHT` at it.

- Browser icons (`src/app/icon.svg`, `favicon.ico`, `apple-icon.png`), drawn
  from the mark in `src/lib/brandMark.ts`:

  ```sh
  node scripts/brand-icons.mjs
  ```

- Share image (`src/app/opengraph-image.png` and its alt text), which needs a
  network connection for Geist:

  ```sh
  PLAYWRIGHT=/path/to/node_modules/playwright node scripts/og-image.mjs
  ```

- Posters that stand in for the live device renders without JavaScript
  (`public/mockups/*-poster.webp`). Start the site with `npm run dev` first:

  ```sh
  PLAYWRIGHT=/path/to/node_modules/playwright node scripts/posters.mjs http://localhost:3000/
  ```
