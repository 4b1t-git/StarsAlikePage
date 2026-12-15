# Premium landing redesign

Objective: rebuild the Stars Alike landing (starsalike.com) as a premium, smooth, conversion-focused page that presents the Android app accurately. Branch: `premium-landing-redesign-262a030b`. Delivery strategy: `ask-on-risk`. Test runner: none exists (no test framework in the repo); checks are `npm run lint`, `npx tsc --noEmit`, `npm run build` (static export) and visual review at 390, 834 and 1440 px wide.

## Specs

Everything below S1 is the orchestrator's design direction, derived from the two skills the user has installed for this work and from evidence read in the app repository and Notion. They are assumptions the user can veto, not user quotes.

### S1 — User request (verbatim, authoritative)

> "quiero que utilices las mejores practicas para poder presentar la app, puedes rediseñar la landing completa pero tienes que entregar algo de una calidad superior, despliega agentes opus para codear, tu no toques codigo. puedes revisar el repositorio de la app y notion para que veas todo lo que necesites ver de la app, quiero que la pagina se vea. ultra premium, suave y tenga las mejores practicas de landing pages para que se vea como una app de calidad."

Acceptance: the page reads as a quality product page ("ultra premium, suave"), follows landing page best practice, and every product claim is true of the current app.

### S2 — Governing skills (read both in full before writing)

- `/Users/4b1t/.claude/skills/landing-page-design/SKILL.md` (structure, copy rules, visual system; Part B values are binding)
- `/Users/4b1t/.claude/skills/redesign-existing-projects/SKILL.md` (audit list and Design values; binding)
- `AGENTS.md` in this repo: this Next.js version (16.2.6) has breaking changes. Read the relevant guide under `node_modules/next/dist/docs/` before writing code that touches fonts, metadata, images, static export, or routing.

Where this document and a skill disagree, this document wins (it records deliberate exemptions).

### S3 — One offer, one audience, one action

- Offer: Stars Alike, a personal notes and notebook app for Android. Writing is free and unlimited.
- Audience: people who write to think (notes, journals, ideas), Spanish speaking, on Android phone or tablet.
- Primary action: open the Google Play listing (`PLAY_STORE_URL` from `src/lib/site.ts`). It is the only CTA above the fold. The same CTA repeats in Plans and in the final section. No secondary button in the hero.
- Layout type A (classic hero plus sections): the product is understandable from real screenshots.
- Language: all visible copy in neutral Spanish, `tú` form. Code, identifiers and comments in English.

### S4 — Visual system (page chrome)

Binding values, all from the skills:

- Typeface: **Geist** only, via `next/font/google`. Geist Mono only where monospace is functional (numerals, key hints such as `/` and `[[`). No italics anywhere. Weights 400, 500, 600; never above 700. Remove Fraunces, Inter and VT323 from the page chrome.
- Type scale: Tailwind default steps only. No arbitrary sizes (`text-[..]`, `clamp`, `cqw`) in page chrome. Headings `text-wrap: balance`, body `text-wrap: pretty`. Negative tracking on large headings, body measure about 65 characters.
- Colors: page background `#000000`. Surfaces only from `#181818`, `#1F1F1F`, `#272727`, `#313131`. Text is white at opacity tiers. **One accent: Turquesa `#40E0D0`**, used sparingly (links, focus ring, small marks, active states). No second accent in the chrome.
- No gradient backgrounds of any kind (remove `GradientMesh`, the radial vignettes, the hero linear fade). The only gradient is the hero `h1` text: left to right `#FFFFFF` to `#9B9B9B`.
- Depth comes from real product imagery, layering and overlap, full perimeter hairline borders, tinted shadows with one light direction, and a subtle fixed grain overlay. A starfield is allowed as imagery in the hero only, subtle, and never required for first paint.
- Spacing: only 0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96 px (Tailwind 0, 0.5, 1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 24). Max content width 1200 to 1280 px.
- Radius: Tailwind values only. Nested shapes with a gap under 32 px: inner = outer minus gap (when the result is above 2).
- Borders: never on a single side of a card.
- Buttons: main `text-base` semibold, padding 8 px vertical and 12 px horizontal, plus `min-height: 48px` for touch; header button `text-sm` semibold. Every interactive element has hover, active (`scale(0.98)`) and a visible focus ring.
- Icons: Phosphor only (`@phosphor-icons/react`, SSR import path for server components), one weight throughout. Remove the `✦` text glyph ornaments and the custom star cursor.
- Brand mark: the app's real logo (open book with a rising four point star). Port its geometry to an inline SVG from the app repository, read only: `/Users/4b1t/Documents/Projectos/StarsAlike-main` (`MarkGeometry.kt`). Wordmark text: `Stars Alike` in Geist, not italic.
- Motion: every transition uses `cubic-bezier(0.32,0.72,0,1)`; baseline 700 ms, micro interactions never under 200 ms. Scroll reveals: `translate-y-16 blur-md opacity-0` to rest over 800 ms or more, staggered, via `IntersectionObserver` (or CSS scroll driven animation with a fallback). Never `window.addEventListener('scroll')` unthrottled. Animate only `transform`, `opacity`, `filter`. `prefers-reduced-motion` disables movement and shows final states.
- Navigation: floating glass island pill (`mt-6 mx-auto w-max rounded-full`, backdrop blur, hairline border). Links: Funciones, Cómo funciona, Premium, Preguntas, plus the compact Play button. Current section indicated (IntersectionObserver scrollspy). Mobile: hamburger whose lines rotate into an X, opening a screen filling overlay (`backdrop-blur-3xl bg-black/80`) with links staggered in from `translate-y-12 opacity-0`. Focus is trapped while open, Escape closes, body scroll locked.
- A skip to content link is the first focusable element.

**Exemption (deliberate):** anything rendered *inside a device frame* is a depiction of the product and keeps the app's own typography, italics, colors, Crema theme and accent palettes. The chrome rules above do not apply inside device frames. The accent picker in S8 must recolor only the device render, never the page chrome.

**Exemption (deliberate):** the FAQ disclosure may transition its own block size (opening a panel changes layout by definition). Everything else animates only `transform`, `opacity` and `filter`.

### S5 — Performance and quality budget

- Hero LCP image at most 200 KB, with intrinsic `width`/`height`, high fetch priority. Use the existing `*-display.webp` variants where they suffice.
- No canvas, no blend mode full viewport layer, and no client JS required for the hero to look finished. At most one canvas animating at a time, paused when off screen.
- Heavy interactive mockups load lazily near the viewport and reserve their space (no layout shift).
- No fixed full viewport animated backdrop.
- `npm run lint`, `npx tsc --noEmit` and `npm run build` pass with zero errors. Static export must keep working (`output: "export"`, `trailingSlash`, `images.unoptimized`, `asset()` base path helper).
- Semantic HTML (`header`, `nav`, `main`, `section`, `footer`), one `h1`, ordered headings, alt text on meaningful images, decorative layers `aria-hidden`.
- Remove dead code and unused assets listed in the Log (L3).

### S6 — Page outline and copy

Copy rules: sentence case, no hyphen or dash characters inside copy, no exclamation marks, no cliches ("Eleva", "sin fricción", "potencia"), active voice. Use the copy below as written; wording may change only to fix an orphan or a line break, never to add a claim.

Section order and ids:

1. **Hero** `#inicio`
   - Label: `App de notas para Android`
   - H1 (break after "querer"): `El cuaderno que vas a querer` / `abrir cada día.`
   - Sub: `Stars Alike es una app de notas para Android. Escribe en páginas limpias, enlaza tus ideas y míralas crecer como una constelación.`
   - CTA: `Descargar en Google Play` (Play logo, links to `PLAY_STORE_URL`)
   - Proof line under the CTA: `Gratis para escribir sin límite` · `Android 8.0 o superior` · `Teléfono y tablet`
   - Visual: the real tablet screenshot with the real phone screenshot overlapping it, in refined device frames (captures in S10.1). H1 and sub capped at 680 px.
2. **Tagline reveal** (skill B11, mandatory): large type, words activate one at a time from about 30% opacity as they cross a trigger line.
   - `Lo que no escribes se queda dando vueltas. En una página se ordena y lo puedes mirar con calma.`
3. **Benefits** `#funciones`: heading `Hecho para escribir, enlazar y volver`. Four rows in a two column zig zag (never three equal cards), each with a product visual:
   - **Escribe sin distracciones**: `Un editor por bloques con títulos, listas, citas, casillas, código e imágenes. Escribe / para insertar un bloque sin soltar el teclado.` Visual: S10.2.
   - **Cada página se vuelve una estrella**: `Enlaza páginas con [[ y míralas formar constelaciones. Cada cuaderno brilla con sus páginas alrededor.` Visual: S10.3.
   - **Solo para ti**: `Guarda en la bóveda las páginas que no quieres a la vista y ábrelas con tu huella o el bloqueo de tu dispositivo. También puedes bloquear la app completa. No hay feed público.` Visual: an abstract designed vignette (not a fake screenshot).
   - **Del teléfono a tu tablet**: `Inicia sesión y tu cuaderno te sigue. Empieza una idea en el teléfono y termínala en la tablet, con un indicador que te dice cuándo quedó guardada.` Visual: S10.4.
   - Closing row `También incluye`: `Modo enfoque con Pomodoro`, `Widget Continuar escribiendo`, `Etiquetas`, `Logros`. Names only, no tier claims.
4. **How it works** `#como-funciona`: heading `Tres pasos y ya estás escribiendo`
   - 1 `Crea tu primer cuaderno`: `Instala la app, inicia sesión con Google o con tu correo y escribe una línea. Con eso ya tienes tu primera página.`
   - 2 `Escribe y enlaza`: `Organiza cuadernos y páginas a tu manera. Cuando una idea toca a otra, enlázalas con [[.`
   - 3 `Mira crecer tu cielo`: `Cada página nueva es una estrella más. Vuelve a ellas desde la constelación o desde tus etiquetas.`
5. **Personalization showcase** `#personalizacion`: see S8. Heading `Hazlo tuyo`. Sub: `Dos temas, siete colores de acento, cinco tipografías y seis texturas de papel. Prueba aquí los temas y los colores.` Note under the controls: `Cosmos, Turquesa, la tipografía Editorial y dos papeles vienen gratis. El resto llega con Premium.`
6. **Plans** `#premium`: heading `Escribir es gratis. Premium lo hace más tuyo.` Two columns (not three towers), lists starting at the same vertical position:
   - `Gratis`: `Cuadernos y páginas sin límite` · `Editor por bloques` · `Bóveda para 3 páginas por cuaderno` · `Tema Cosmos y acento Turquesa` · `Tipografía Editorial` · `Papeles Grano y Liso` · `Fotos por enlace` · `3 cambios de fondo al día`
   - `Premium`: `Bóveda sin límite` · `Exportar a PDF con su papel y su tipografía` · `Fotos desde tu galería` · `Notas de voz` · `Tema Crema` · `6 colores de acento más` · `4 tipografías más` · `4 texturas de papel más` · `Cambios de fondo sin límite` · `Más logros`
   - Under Premium: `Elige plan mensual, trimestral, anual o un pago único para siempre. Google Play muestra el precio en tu moneda.` Reassurance: `Cancela cuando quieras` · `Pago seguro con Google Play`. **No prices on the page.**
7. **Trust** `#confianza`: heading `Tus notas son tuyas`
   - `Sin feed ni algoritmo`: `Stars Alike es un cuaderno personal. Nada de lo que escribes se publica.`
   - `Bóveda con huella`: `Las páginas en bóveda aparecen veladas y se abren con tu huella o el bloqueo del dispositivo.`
   - `Cifrado en tránsito y en reposo`: `Tu contenido viaja y se guarda cifrado en servidores de Google. No lo vendemos ni lo usamos para publicidad.` followed by a text link `Política de privacidad` to `/privacidad`
   - `Tú decides`: `Desde Ajustes puedes dejar de compartir datos de uso, borrar toda tu actividad o eliminar tu cuenta.`
8. **FAQ** `#preguntas`: heading `Preguntas frecuentes`. Not a chevron accordion stack: a side by side layout (heading column, list column) with inline disclosure. Questions and answers:
   1. `¿Stars Alike es gratis?` `Sí. Puedes crear cuadernos y páginas sin límite sin pagar. Premium añade opciones de personalización y comodidad, como exportar a PDF, la bóveda sin límite, el tema Crema y más colores, tipografías y papeles.`
   2. `¿Cuánto cuesta Premium?` `Hay planes mensual, trimestral y anual, además de un pago único para siempre. Google Play muestra el precio en tu moneda antes de confirmar. No hay prueba gratuita, pero todo lo esencial para escribir ya es gratis.`
   3. `¿En qué dispositivos funciona?` `En teléfonos y tablets con Android 8.0 o superior. La interfaz se adapta a pantallas grandes.`
   4. `¿Necesito una cuenta?` `Sí. Inicias sesión con Google o con tu correo para que lo que escribes quede guardado y disponible en tus otros dispositivos.`
   5. `¿Funciona sin conexión?` `Necesitas conexión para iniciar sesión. Después puedes seguir escribiendo sin red y tus cambios se sincronizan cuando vuelve la conexión.`
   6. `¿Quién puede ver mis notas?` `Tus notas no se publican en ningún sitio: no hay feed ni perfiles públicos. El contenido se cifra en tránsito y en reposo en servidores de Google. No usamos cifrado de extremo a extremo, así que el equipo técnico podría acceder al contenido si hiciera falta, por ejemplo para resolver un fallo que reportes.`
   7. `¿Qué es la bóveda?` `Una protección por página. Las páginas en bóveda se muestran veladas y piden tu huella o el bloqueo del dispositivo para abrirse. Gratis puedes proteger hasta 3 páginas por cuaderno y con Premium no hay límite.`
   8. `¿Puedo sacar mis notas de la app?` `Sí. Con Premium exportas cualquier página a PDF con su papel y su tipografía.`
   9. `¿En qué idiomas está?` `En español y en inglés.`
   10. `¿Cómo contacto con soporte?` `Escribe a starsalike.soporte@gmail.com.`
9. **Final CTA**: heading `Empieza tu primer cuaderno hoy`, sub `Una línea basta.`, the same Play CTA and the same proof line as the hero.
10. **Footer**: mark and wordmark, `Privacidad` (`/privacidad`), `Soporte` (mailto), `© 2026 Stars Alike`. No link farm. No terms link (no terms document exists; do not invent one).

### S7 — Claims that must not appear

No sharing, couples, collaboration, comments or "toque social". No dictation or speech to text. No free trial. No user counts, ratings, reviews or testimonials (none exist; do not fabricate). No end to end encryption, "solo tú puedes leerlo" or "sin anuncios". No "sin cuenta". No promise that sync is free. No calendar integration. No hardcoded prices. Before depicting any app screen, confirm it exists in the current app by reading the app repository (read only).

### S8 — Personalization showcase

Coded, app faithful renders inside refined device frames, with the content and fidelity rules of S10. Screens: `Inicio`, `Cuaderno` (the open notebook `Kioto en otoño`), `Constelación`. Controls with real in app names: accent (Turquesa, Rosa, Aurora, Solar, Lavanda, Coral, Hielo), theme (Cosmos, Crema), and screen. The accent and theme apply to the device render only, scoped by CSS variables on the showcase container; remove the page wide accent cycling. Controls are real buttons with `aria-pressed`, visible focus, keyboard operable, arrows available on touch and pointer. Do not animate `width`/`height`. Show only screens that exist in the current app (S7).

### S9 — SEO, metadata and ship items

- Index the page. Title `Stars Alike: app de notas y cuadernos para Android`. Meta description about 150 characters built from the hero sub. Keep canonical, Open Graph and Twitter tags; `og:image` rendered with the new visual system.
- JSON-LD: `MobileApplication` (name, operating system Android 8.0 or later, category, free offer; **no** `aggregateRating`) and `FAQPage` generated from the same FAQ data as the visible list.
- Favicon and app icon from the real logo mark.
- A branded `not-found` page with a way back.
- `/privacidad` restyled to the new system (nav, footer, typography) with its legal text unchanged.
- `sitemap.ts` must not emit a new `lastModified` on every build.

### S10 — Product imagery

Every device render on the page shows the current app (v5.29) with **the same demo account**, so the visitor follows one person's notebooks from the hero to the last section. The captures were made for the Play listing with a demo account (`Alex`, no personal data, free licensed photos).

Sources, read only, never modified: `/Users/4b1t/Documents/Projectos/StarsAlike-store-screenshots/assets/ui/*.png` (Spanish; phone 1080 x 2424, tablet 1920 x 1200) and the demo content in `demo/seed_es.py` of the same folder. `assets/en/ui` may be used as a layout reference only. Never use `assets/archive-*` or `assets/raw` (the owner's account) and never open any other file in `demo/`. Download nothing.

1. Hero: tablet `tablet_kioto.png` with phone `home_dark.png`.
2. `Escribe sin distracciones`: a close up of the editor, cropped in so its text is readable: the page `Lo que aprendí caminando` on paper, with its tags and its internal link, the app's toolbar, and the `/` menu open with the app's real command names and look.
3. `Cada página se vuelve una estrella`: the constellation with nodes drawn as four point stars, as the app draws them (`sparklePath`, `GraphStarPinch`), with the demo notebooks, tags and hues of `constellation.png`. No placeholder labels such as `Página 1`.
4. `Del teléfono a tu tablet`: the same page open on both devices: `editor.png` on the phone, with its cloud indicator, and the tablet editor showing that same page.
5. Showcase (S8): the three screens in both themes and all seven accents.
6. Fidelity, for every coded render: monogram avatar `AL`; the fourth tab is `Tu historia` (a line with nodes, not a calendar); greeting `Buenos días, Alex`; text on paper in the app's serif; star size and density measured from the captures; paper texture as subtle as in the captures; the phone constellation header reads `Constelación` alone, without `Tu` and without the cozy line; figures 14 notebooks, 544 words, 39 pages, 8 tags.
7. No generated looking covers. Photos come from the captures.
8. No screenshot appears twice on the page as a static image.
9. Images and code replaced by this work are deleted.

## Tasks

- [x] T1 — Foundation, navigation, hero, footer (S2, S3, S4, S5, S6.1, S6.10). Route: delegated (user instruction: Opus agents write all code). Commits: `8f8370f` (dependency), `00322a2` (foundation). Evidence: lint, tsc, build exit 0; screenshots reviewed at 390 and 1440.
- [x] T2 — Tagline reveal, benefits, how it works (S4, S5, S6.2 to S6.4, S7). Route: delegated. Commit: recorded in L9. Evidence: lint, tsc, build exit 0; screenshots reviewed at 390 and 1440.
- [x] T3 — Personalization showcase and plans (S4, S5, S6.5, S6.6, S7, S8). Route: delegated. Commit: recorded in L10. Evidence: lint, tsc, build exit 0; screenshots reviewed at 390 and 1440.
- [ ] T4 — Trust, FAQ, final CTA, not found, privacy restyle, SEO (S4, S5, S6.7 to S6.9, S7, S9). Route: delegated. Commit: pending
- [ ] T5 — Product imagery for the hero and the benefits (S4, S5, S6.1, S6.3, S7, S10 items 1 to 4 and 6 to 9). Route: delegated. Commit: pending
- [ ] T6 — Showcase on the demo content (S4, S5, S7, S8, S10 items 5 to 9). Route: delegated. Commit: pending
- [ ] T7 — Whole page polish and QA against both skill checklists at 390, 834, 1440 px (all S#; polish notes in L7, L9, L10). Route: delegated. Commit: pending

Tasks run one after another in the same worktree so each writer sees the previous work and can run the dev server alone. The parent owns git.

## Log

- L1 (2026-12-14, user, verbatim): "quiero que utilices las mejores practicas para poder presentar la app, puedes rediseñar la landing completa pero tienes que entregar algo de una calidad superior, despliega agentes opus para codear, tu no toques codigo. puedes revisar el repositorio de la app y notion para que veas todo lo que necesites ver de la app, quiero que la pagina se vea. ultra premium, suave y tenga las mejores practicas de landing pages para que se vea como una app de calidad."
- L2 (2026-12-14, evidence): product facts come from the app repository (`PremiumLimits.kt`, `Palette.kt`, `SurfaceTheme.kt`, `Theme.kt`, `strings.xml`, `MarkGeometry.kt`) and Notion (hub "Stars alike", "Precios y posicionamiento", "Carrusel de funciones", "Privacidad y cumplimiento"). App tokens: Cosmos void `#050505`, Crema void `#F0EAD6`; accents Turquesa `#40E0D0`, Rosa `#E38AA8`, Aurora `#4FD89B`, Solar `#E6B24A`, Lavanda `#B392E6`, Coral `#FF9E6B`, Hielo `#6FA8FF`; typefaces Editorial (Fraunces plus Inter), Pixel, Máquina de escribir, Manuscrita, Redondeada; papers Grano, Liso, Puntos, Fibra, Lino, Polvo estelar. minSdk 26. Languages es, en.
- L3 (2026-12-14, evidence, landing map): dead code `PhoneMockup.tsx`, `PhoneMockupGallery.tsx`; unused CSS `.animate-twinkle/-shoot/-drift/-pulse-ring/-ticker/-rim`, `.word-reveal`, `.gradient-text`, `.constellation-station`, `.tilt-*`, `.phone-glow` and their keyframes; unused images `phone-inicio-real-display.webp`, `tablet-inicio-real-display.webp`, `tablet-editor-real.webp`, `tablet-avatar-real.webp` (the `-display` variants should replace the heavier originals where possible). Current copy contains false claims to remove: dictation, sharing, "toque social", "funciones sociales". `node_modules/` was not installed at the start. No `not-found`, no JSON-LD. Hero currently ships two canvases, a fixed blend mode backdrop and a 588 KB image.
- L4 (2026-12-14, open, for the user): Notion task SA-124 says the Google Play listing is still a draft and no production release was found. The CTA keeps pointing at `PLAY_STORE_URL` as the live site does today.
- L6 (2026-12-14, T1 handoff, design system as built): tokens `bg-canvas`, `bg-surface-1..4`, `text-fg`, `text-fg-secondary`, `text-fg-tertiary`, `bg-line`, `text-accent`, `ease-fluid`, `max-w-hero`, `shadow-device`, `shadow-device-front`, `shadow-island`. Primitives in `src/components/ui/`: `Section` and `SectionHeader` (`<Section id labelledBy>` plus `<SectionHeader titleId eyebrow? title description? align>`; content sits `mt-16 md:mt-20` below the header; title ids follow `<id>-titulo`), `Reveal` (`as`, `delay` in steps of 80 ms; fades up once, inert with reduced motion or no JS), `PlayStoreButton` (`size="default" | "compact"`), `ProofLine` (`align`), `BrandMark` and `BrandLogo`, `TabletFrame` and `PhoneFrame` from `DeviceFrame` (`aspect`, `depth="base|front"`, `className`, `screenClassName`; adds `.device-render`, the only scope where the app fonts Fraunces, Inter and VT323 apply). Icons: Phosphor from `@phosphor-icons/react/dist/ssr`, regular weight, `size-4` or `size-5`. Read each primitive's header comment before using it. Hero images: `public/mockups/tablet-inicio-hero.webp`, `phone-inicio-hero.webp`; editor screenshot `tablet-editor-real-display.webp`.
- L7 (2026-12-14, pending cleanup): `scripts/generate_mockup_accent_masks.py` reads images that no longer exist; `PullQuote.tsx`, `MarqueeTags.tsx`, `ReleaseSections.tsx` are unimported and contain retired claims. Owner: T4 removes `ReleaseSections.tsx` after reusing nothing false from it; T5 sweeps the rest. Polish notes for T5: at 1440 the hero phone could sit 16 to 24 px lower; active mobile menu link should be white.
- L8 (2026-12-14, review): `8f8370f` assessed high (item 5, dependency), consent granted by the user, risk lens approved and acknowledged (lineage `review-0371e890c28a87b6`). Reviewed boundary is now `8f8370f`. Advisory, non blocking: pin `@phosphor-icons/react` to the exact version `2.1.10` to match the other direct dependencies (owner: T5). `00322a2` assessed medium, `review_due` false (`under_budget`): pending, not auto reviewed. The whole range `cb66d04..00322a2` could not be reviewed as one candidate (`lens_context_budget_exceeded`).
- L9 (2026-12-14, T2 handoff): T2 committed as `feat(landing): add tagline reveal, benefits and how it works` (the commit after `00322a2`). New primitives: `ui/Kbd` (inline key hint in Geist Mono), `ui/ScrollWords` (word by word scroll reveal; `breakPhrasesFrom`), `sections/benefits/Keycap`. New tokens `shadow-key`, `shadow-glow`, `animate-seal-pulse`. Animation hooks that run only under a parent `Reveal`: `data-draw`, `data-light` (with `--light-delay`), `data-lift`. `ConstellationMockup` labels now say Cuaderno/CUADERNOS (the app retired Diario/DIARIOS); other mockups still need the same check. Decision: the real editor screenshot keeps its `Compartir` item (it is the Android share sheet of the real app, not the retired pairing feature); no copy mentions sharing. Polish notes for T5: the editor screenshot shows an empty page and the Lavanda accent, so it undersells the editor and clashes with the Turquesa system (fill it with a written page in app typography inside the device render and recolor the accent); scrollspy keeps `Funciones` highlighted while `Cómo funciona` fills the screen at 1440; toolbar lift in the editor scene is too subtle; fingerprint pulse should tie to the reveal instead of looping.
- L10 (2026-12-15, T3 handoff): T3 committed as `feat(landing): add personalization showcase and plans` (the commit after `3875062`). Showcase lives in `sections/showcase/` (`looks.ts`, `ShowcaseStage`, `ShowcaseControls`), `ui/ScaledCanvas` scales the coded mockups. Screens verified against the app at `9d940f31` (v5.29): Inicio, Cuadernos, Constelación, Tu historia, Ajustes exist; Calendario, reminders and the Compartidos tab do not. Typeface and paper controls were not added, so the section sub says `Prueba aquí los temas y los colores.` `ProofLine` gained an optional `points` prop. Polish notes for T5: (a) on Plans the two cards are centered and inset while the heading aligns to the container, so their left edges do not match; (b) stars inside the device renders are larger and blurrier than in the real app captures and cross the text, most visibly in Crema where they read as specks; (c) `tablet-inicio-hero.webp` and `phone-inicio-hero.webp` still show the retired labels `DIARIOS` and `ÚLTIMOS DIARIOS`; (d) the tablet constellation names two notebooks that no other screen lists; (e) without JavaScript there is an empty gap where the showcase dock would be.
- L11 (2026-12-15, correction, evidence): the first draft of S6.7 and S6.8 question 6 said the privacy policy explains who can access the content. It does not: neither the site page `/privacidad` (1 September 2026) nor the policy the app opens (Notion, 22 October 2026) says so; only an unpublished draft does (Notion "Privacidad y cumplimiento"). Copy rewritten to state the facts directly. Settings labels verified in the app `strings.xml`: `Compartir datos de uso` (819), `Borrar toda mi actividad` (300), `Eliminar cuenta` (311).
- L12 (2026-12-15, open, for the user): the legal text of `/privacidad` is out of date. It describes dictation, shared notebooks and presence, which the app retired, and omits PostHog usage analytics and voice notes. Rewriting legal text is the user's decision; T4 restyles the page with the wording unchanged.
- L13 (2026-12-15, evidence and decision): found current Spanish captures of the app with a demo account, taken 2026-11-26 (app HEAD `9d940f31`, v5.29, 2026-11-27). Compared with them, the landing is out of date or inaccurate: the hero and devices images show the owner's own avatar and notes, the retired `DIARIOS` labels, a Premium typeface and a retired calendar tab; the editor image is an empty page with the Lavanda accent; the coded constellation draws circles where the app draws four point stars (`GraphViewScreen.kt:2070`); the coded phone screens keep the calendar tab, `Tu constelación` and a cartoon avatar; text on paper uses Inter where the app uses its serif; the covers look generated. S10 added, S8 screens changed, and the former T5 split into T5 (imagery), T6 (showcase) and T7 (polish). Polish notes that said "T5" now belong to T7, except the ones S10 resolves.
- L5 (2026-12-14, decision): test first exception. The repo has no test runner and the change is presentational; adding a framework was not requested. Proof is lint, typecheck, static build and visual review.
