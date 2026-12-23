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
   - **Cada página se vuelve una estrella**: `Enlaza páginas con el botón [link button] y míralas formar constelaciones. Cada cuaderno brilla con sus páginas alrededor.` Visual: S10.3.
   - **Solo para ti**: `Guarda en la bóveda las páginas que no quieres a la vista y ábrelas con tu huella o el bloqueo de tu dispositivo. También puedes bloquear la app completa. No hay feed público.` Visual: an abstract designed vignette (not a fake screenshot).
   - **Del teléfono a tu tablet**: `Inicia sesión y tu cuaderno te sigue. Empieza una idea en el teléfono y termínala en la tablet, con un indicador que te dice cuándo quedó guardada.` Visual: S10.4.
   - Closing row `También incluye`: `Modo enfoque con Pomodoro`, `Widget Continuar escribiendo`, `Etiquetas`, `Logros`. Names only, no tier claims.
4. **How it works** `#como-funciona`: heading `Tres pasos y ya estás escribiendo`
   - 1 `Crea tu primer cuaderno`: `Instala la app, inicia sesión con Google o con tu correo y escribe una línea. Con eso ya tienes tu primera página.`
   - 2 `Escribe y enlaza`: `Organiza cuadernos y páginas a tu manera. Cuando una idea toca a otra, enlázalas con el botón [link button].` (L22: the app links with its toolbar button, not `[[`)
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
   6. `¿Quién puede ver mis notas?` `Tus notas no se publican en ningún sitio: no hay feed ni perfiles públicos. El contenido se cifra en tránsito y en reposo en servidores de Google. No usamos cifrado de extremo a extremo, así que el equipo técnico podría acceder al contenido en casos contados, como resolver un fallo que reportes. Los explicamos en la política de privacidad.` (`política de privacidad` links to the `acceso` section of `/privacidad`)
   7. `¿Qué es la bóveda?` `Una protección por página. Las páginas en bóveda se muestran veladas y piden tu huella o el bloqueo del dispositivo para abrirse. Gratis puedes proteger hasta 3 páginas por cuaderno y con Premium no hay límite.`
   8. `¿Puedo sacar mis notas de la app?` `Sí. Puedes enviar el texto de cualquier página a otra app y, con Premium, exportarla a PDF con su papel y su tipografía.`
   9. `¿En qué idiomas está?` `En español y en inglés.`
   10. `¿Cómo contacto con soporte?` `Escribe a soporte@starsalike.com.`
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
- `/privacidad` restyled to the new system (nav, footer, typography), with the text of S11 and an index of its sections.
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

### S11 — Privacy policy text

The legal text of `/privacidad`, requested by the user (L14). Transcribe it word for word into the policy data: headings, sentences and order. Each section gives its anchor id and heading. `**x**` is an emphasized lead; links are written as Markdown links. Date shown: `15 de diciembre de 2026` (ISO `2026-12-15`, also used by the sitemap). It describes the app as of v5.29. Version 2 (data on the phone without an account, Google Drive backup, sync only with Premium) needs a new text before it ships. Sources in L15.

**`resumen` · En pocas palabras**

- **No vendemos tus datos** ni los usamos para publicidad.
- **Ninguna otra cuenta puede leer lo que escribes.** No hay perfiles públicos.
- **No usamos cifrado de extremo a extremo.** Tu contenido viaja y se guarda cifrado, pero nuestro equipo técnico podría acceder a él en [tres casos concretos](#acceso).
- **La app envía datos de uso**, nunca lo que escribes. Puedes desactivarlos en Ajustes.
- **Puedes eliminar tu contenido o tu cuenta** [cuando quieras](#eliminar-cuenta), desde la app o por correo.

**`alcance` · Alcance y responsable**

Esta política explica qué datos tratan la aplicación Android Stars Alike y este sitio web, publicado en starsalike.com, y qué puedes decidir sobre ellos. El responsable del tratamiento es Stars Alike. Para consultas de privacidad puedes escribir a [soporte@starsalike.com](mailto:soporte@starsalike.com).

**`datos` · Qué datos trata la aplicación**

- **Cuenta:** tu correo, el nombre que muestras, un identificador de usuario y, si entras con Google o la añades, tu foto de perfil. Si entras con correo y contraseña, Firebase Authentication gestiona la contraseña y nosotros no podemos verla.
- **Contenido:** cuadernos, páginas, etiquetas, enlaces, portadas, imágenes, logros y ajustes de apariencia. Al guardar una imagen, el servidor elimina sus metadatos, incluida la ubicación.
- **Notas de voz:** si grabas una, el audio se guarda en la nube hasta que la borras. No lo transcribimos.
- **Compras:** el producto, su vencimiento, el identificador de compra que emite Google Play y el correo verificado de tu cuenta. Google Play procesa el pago y nunca recibimos los datos de tu tarjeta.
- **Uso de la app:** eventos como crear una página, usar el buscador o abrir la pantalla Premium, junto con tu identificador de usuario, tu dirección IP y datos técnicos como el modelo del teléfono y las versiones de Android y de la app. Nunca incluyen lo que escribes, tus títulos ni lo que buscas.
- **Fallos:** si la app falla, un informe con el error, el modelo del teléfono, las versiones de Android y de la app y un identificador de instalación. No lo vinculamos a tu cuenta. Estos informes no se pueden desactivar.
- **Registros del servidor:** la dirección IP y el identificador de usuario de las solicitudes que recibimos, y contadores de uso por cuenta que frenan abusos.
- **Mensajes de soporte:** si nos escribes, tu correo y lo que nos cuentes.

**`finalidad` · Para qué los usamos**

- Crear tu cuenta, guardar lo que escribes y sincronizarlo entre tus dispositivos.
- Verificar y restaurar tus compras, y evitar fraudes.
- Proteger el servicio frente a abusos y corregir fallos.
- Entender qué partes de la app se usan, para mejorarlas.
- Responder a tus mensajes.

No creamos perfiles publicitarios. Si vives en el Espacio Económico Europeo o en el Reino Unido, la base legal es prestarte el servicio que nos pides. Para la seguridad, la prevención de fraudes, la corrección de fallos y los datos de uso, es nuestro interés legítimo, y puedes oponerte escribiéndonos.

**`acceso` · Quién puede ver tu contenido**

Las reglas del servidor impiden que otra cuenta lea o cambie lo tuyo. Tu contenido se cifra en tránsito y en reposo en servidores de Google, y Firebase App Check añade una señal más para verificar que las solicitudes vienen de la app.

No usamos cifrado de extremo a extremo: quien administra el servicio tiene la capacidad técnica de acceder al contenido. Solo lo haríamos para:

- Resolver un problema técnico que nos hayas reportado y que no se pueda diagnosticar de otra forma.
- Cumplir una obligación legal.
- Investigar un problema de seguridad.

El bloqueo de la app y la bóveda protegen el acceso desde tu teléfono con la huella, el rostro o el bloqueo del dispositivo. No añaden otro cifrado en el servidor. Android hace la comprobación y la app solo recibe el resultado, nunca tus datos biométricos.

Ningún sistema es completamente infalible, por lo que revisamos y actualizamos las medidas de protección junto con la aplicación.

**`proveedores` · Con quién los compartimos**

Solo con los proveedores que hacen funcionar la app. Cada uno recibe lo que necesita para su parte.

- **Google Firebase:** guarda tu cuenta, tu contenido, tus imágenes y tus notas de voz, ejecuta nuestras funciones de servidor, protege la app y recibe los informes de fallos.
- **Google Play:** distribuye la app, procesa los pagos y nos confirma las compras. Para vincular una compra a tu cuenta le enviamos un código derivado de tu identificador.
- **PostHog:** recibe los datos de uso de la app.
- **Unsplash:** cuando buscas una portada, nuestro servidor le envía lo que buscas sin decirle quién eres. Tu teléfono descarga las fotos directamente de Unsplash, que recibe tu dirección IP.
- **Google Fonts:** recibe tu dirección IP cuando la app descarga una tipografía.

Si pegas en una página la dirección de una imagen o de un sitio, tu teléfono la pide directamente a ese sitio, que recibe tu dirección IP.

Firebase y PostHog tratan estos datos en Estados Unidos. También podríamos entregar información si una ley o una autoridad competente nos obliga.

**`permisos` · Permisos del teléfono**

- **Micrófono:** para grabar notas de voz. Se pide la primera vez que grabas.
- **Notificaciones:** para el aviso diario de escritura y el temporizador de Enfoque.

La app no pide acceso a tu ubicación, tus contactos, tu cámara ni tu galería. Cuando añades una imagen, el selector de Android entrega solo la que eliges.

**`telefono` · Qué queda en tu teléfono**

Para funcionar sin conexión, la app guarda en el teléfono una copia de tus páginas, imágenes y notas de voz, incluidas las páginas en bóveda. También guarda tus preferencias, tus horas de aviso y tus sesiones de Enfoque. Nada de esto entra en la copia de seguridad de Android.

Al cerrar sesión se borra la copia de tu contenido. Si quedan cambios sin sincronizar, el texto se conserva para no perderlos y se envía cuando vuelves a entrar.

**`conservacion` · Cuánto tiempo los conservamos**

- **Cuenta y contenido:** mientras mantengas la cuenta o hasta que los borres.
- **Copias de seguridad de Google:** lo que borras puede tardar hasta 180 días en desaparecer por completo de sus sistemas.
- **Informes de fallos:** 90 días.
- **Registros del servidor:** 30 días.
- **Registro de compras:** sin plazo, aunque elimines la cuenta. Sirve para evitar fraudes y para restaurar tu compra.
- **Datos de uso:** eliminar la cuenta no los borra de PostHog. Escríbenos y los borraremos.

**`eliminar-cuenta` · Eliminar tu cuenta o tu contenido**

- **Desde la app:** Ajustes › Zona peligrosa › Eliminar cuenta. Te pediremos confirmar tu identidad.
- **Sin la app:** escribe desde el correo de tu cuenta a [soporte@starsalike.com](mailto:soporte@starsalike.com?subject=Eliminaci%C3%B3n%20de%20cuenta) con el asunto «Eliminación de cuenta». Respondemos en un máximo de 30 días.
- **Qué se borra:** tu cuenta, tu perfil, tus cuadernos, páginas, imágenes, notas de voz, logros y ajustes.
- **Qué se conserva:** si compraste Premium, el registro de la compra, con tu identificador de usuario, el producto y tu correo verificado. También una marca con el identificador de la cuenta eliminada, que impide que una sesión antigua vuelva a escribir en ella.
- **Solo tu contenido:** Ajustes › Zona peligrosa › Borrar toda mi actividad elimina lo que has guardado y mantiene tu cuenta activa.

Eliminar la cuenta no cancela una suscripción Premium. Cancélala antes en Google Play.

**`derechos` · Tus derechos**

Vivas donde vivas, puedes pedirnos ver tus datos, corregirlos, borrarlos o recibir una copia, y puedes oponerte a un uso concreto. Escribe desde el correo de tu cuenta a [soporte@starsalike.com](mailto:soporte@starsalike.com) y respondemos en un máximo de 30 días.

En la app también puedes desactivar los datos de uso en Ajustes › La app › Compartir datos de uso, revisar los permisos desde Android, enviar el texto de una página a otra app y, con Premium, exportarla a PDF.

Si crees que no hemos tratado bien tus datos, puedes reclamar ante la autoridad de protección de datos de tu país.

**`menores` · Menores de edad**

Stars Alike no está dirigida a menores de 13 años y no recopilamos sus datos de forma intencionada. Si sabes que un menor de esa edad nos ha dado datos personales, escríbenos y los eliminaremos.

**`sitio` · Este sitio web**

Este sitio es estático y no incorpora analítica, cookies de seguimiento ni perfilado. Lo aloja GitHub Pages: GitHub puede registrar la dirección IP y datos técnicos de la solicitud para servir las páginas y proteger el servicio.

**`cambios` · Cambios en esta política**

Podemos actualizar esta política cuando cambien las funciones, los proveedores o la ley. Publicaremos aquí la nueva fecha y, si el cambio es importante, avisaremos dentro de la aplicación.

## Tasks

- [x] T1 — Foundation, navigation, hero, footer (S2, S3, S4, S5, S6.1, S6.10). Route: delegated (user instruction: Opus agents write all code). Commits: `8f8370f` (dependency), `00322a2` (foundation). Evidence: lint, tsc, build exit 0; screenshots reviewed at 390 and 1440.
- [x] T2 — Tagline reveal, benefits, how it works (S4, S5, S6.2 to S6.4, S7). Route: delegated. Commit: recorded in L9. Evidence: lint, tsc, build exit 0; screenshots reviewed at 390 and 1440.
- [x] T3 — Personalization showcase and plans (S4, S5, S6.5, S6.6, S7, S8). Route: delegated. Commit: recorded in L10. Evidence: lint, tsc, build exit 0; screenshots reviewed at 390 and 1440.
- [x] T4 — Trust, FAQ, final CTA, not found, privacy page and its new text, SEO (S4, S5, S6.7 to S6.9, S7, S9, S11). Route: delegated. Commit: `79dd508`. Evidence: lint, tsc, build exit 0 rerun by the parent; rendered policy diffed against S11 with no differences; screenshots reviewed at 390 and 1440. Risk: item 3, item 6.
- [x] T5 — Product imagery for the hero and the benefits (S4, S5, S6.1, S6.3, S7, S10 items 1 to 4 and 6 to 9). Route: delegated. Commit: `bd51184`, merged into the feature branch (L17). Evidence: lint, tsc, build exit 0 rerun by the parent after the merge; screenshots reviewed at 390 and 1440. Risk: item 3, item 6.
- [x] T6 — Showcase on the demo content (S4, S5, S7, S8, S10 items 5 to 9). Route: delegated. Commit: `6e88802`. Evidence: lint, tsc, build exit 0 rerun by the parent; screenshots reviewed at 390 and 1440 in both themes; hero and benefits pixel compared by the writer (unchanged). Risk: item 3, item 6.
- [x] T7 — Whole page polish and QA against both skill checklists at 390, 834, 1440 px (all S#; polish notes in L7, L9, L10). Route: delegated. Commit: `955c9b0`. Evidence: lint, tsc, build exit 0 and the S11 diff clean, rerun by the parent; full page reviewed at 1440. Risk: item 3, item 6.

Tasks run one after another in the same worktree so each writer sees the previous work and can run the dev server alone, except T4 and T5, which run at the same time in separate worktrees (L14). The parent owns git.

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
- L12 (2026-12-15, open, for the user): the legal text of `/privacidad` is out of date. It describes dictation, shared notebooks and presence, which the app retired, and omits PostHog usage analytics and voice notes. Rewriting legal text is the user's decision; T4 restyles the page with the wording unchanged. Resolved by L14.
- L14 (2026-12-15, user, verbatim): "continua con las imágenes" and, right after, "actualiza la politica de privacidad". Decisions: S11 holds the new legal text and T4 transcribes it. T5 runs in parallel with T4 in its own worktree (`StarsAlikePage-worktrees/landing-imagery`, branch `premium-landing-imagery`, based on `54f5f4d`), because their files do not overlap apart from four image names; the parent merges that branch locally.
- L15 (2026-12-15, evidence for S11, app repository at `9d940f31` unless noted): account fields `LoginScreen.kt:165-238,618-640`, `ProfileRepository.kt:24,42`; images re-encoded without metadata `functions/media.js:162-195`; voice notes `AudioNotes.kt:88-137`, no transcription code; purchase ledger with UID, product and verified email kept after deletion `functions/purchaseLedger.js:66-68`, `functions/accountDeletion.js`; usage events, on by default, opt out, US host `data/Analytics.kt`; Crashlytics without `setUserId` and without a switch; owner only rules `firestore.rules`, `storage.rules:16-35`; Firestore `nam5` (`firebase.json:4`), functions `us-central1`; Unsplash proxy without UID `functions/unsplash.js:297`; pasted links `ImageUrlResolver.kt`; sign out clears the local copy unless writes are pending `FirestoreLocalCache.kt`, `AppActivity.kt:93`; `allowBackup="false"`; Settings groups `SettingsScreen.kt:1028,1083,2696-2733`; plain text share without Premium `BookDetailScreen.kt:1703`; the server never cancels a subscription. From Notion ("Inventario de datos para la política de privacidad", "Privacidad y cumplimiento", "Producto sólo personal"): the three access cases, server logs with IP and UID for 30 days, the deletion text and its 30 day answer, shared notebook data deleted from production on 2026-10-08. From public documentation: Crashlytics 90 days (firebase.google.com/support/privacy), deletion within 180 days (docs.cloud.google.com/docs/security/deletion; the Notion inventory says about 90, which is wrong). Age 13 comes from the policy the app opens today. Open, for the user: the legal name and postal address of the responsible party are unknown and were not invented; the legal basis wording needs a legal review; the app still opens the older Notion policy; Garrigues reports that Chile's Ley 21.719 was postponed to 15 October 2027 by Ley 21.855 (the official text could not be read), so S11 names no law.
- L16 (2026-12-15, T4 handoff and review): T4 committed as `79dd508`. New pieces: `lib/faq.ts`, `lib/privacy.ts`, `lib/richText.ts`, `lib/metadata.ts` (`pageMetadata`, names the share image explicitly), `lib/structuredData.ts`, `ui/TextLink`, `ui/RichText`, `ui/Disclosure`, `ui/Starfield`, `ui/BookConstellation`, `site/PolicyIndex`, `site/useScrollspy`, `site/JsonLd`, scripts `brand-icons.mjs` and `og-image.mjs`. Native review of `79dd508` alone (lenses risk and readability, consent granted by the user): approved and acknowledged, lineage `review-b4141625c70208ce`; the range from `8f8370f` does not fit the reviewer budget, so `00322a2`, `3875062` and `655f7dd` remain unreviewed (medium, not due). Advisory findings for T7, non blocking: `globals.css:340-349` FAQ star count coupling, `globals.css:310-312` switch magic transforms, `scripts/og-image.mjs:46-49` font internal path and `:65` duplicate dot weight, `useScrollspy.ts:59` footer selector. Polish notes for T7 from the parent and the writer: the Trust phone avatar shows `A` on purple where S10 asks for the `AL` monogram; check the glow behind the closing mark against the no background gradient rule; proof line wraps one then two at 390; generous gap above the footer at 834; `README.md` is still the template; Hero starfield could reuse `ui/Starfield`; Showcase link style duplicates `TextLink`; `robots.txt` has a `Host:` line.
- L17 (2026-12-15, T5 handoff): T5 committed as `bd51184` on `premium-landing-imagery` and merged locally into the feature branch; one conflict in `globals.css` resolved by keeping the imagery styles and leaving out `.cv-auto`, which T4 had deleted as unused. For T6: `lib/demoContent.ts` (`DEMO_ACCOUNT`, `DEMO_NOTEBOOKS`, `DEMO_PAGES`, `DEMO_TAGS`, `DEMO_HOME`, `demoNotebook`, `demoPage`, `demoLinksFrom`, `demoBacklinksTo`, `demoLinkTitle`, `demoDate`); `EditorMockup.tsx` (`EditorSheet({page, slash?, scrolled?})`, `EditorTablet({page, width, height})`, `PaperBacklinks`, `StillSky`); `NavRail({activeIndex, width, height, inCanvas})`; `ConstellationMockup({active})` is a 960 x 600 canvas with no phone layout; `MockupStarfield({active, starCount?, deviceWidth?})`; `ScaledCanvas` takes `--canvas-width` and `--canvas-height`; `DeviceFrame` exports `AppIcon` and `SystemBars`. Star rule: radius (rand x 2 + 0.5) device px, count = canvas height x 70 / 150, scaled by canvas width / 1920 landscape or / 1080 portrait. Paper: `--surface-paper-bright: #f9f2df`, `.paper-grain`. Known showcase defects: phone graph drawn as circles, old figures 10/41/3, `abril_avatar.webp`, calendar tab, rail passed at 1280 scale over the 960 dp graph. Notes for T7: constellation names about 9 px at 834; `library_list.png` and `calibra.png` in the captures folder show the owner's account and must never be used.
- L18 (2026-12-15, T6 handoff): T6 committed as `6e88802`. Showcase screens are now `Inicio`, `Cuaderno` (`Kioto en otoño`) and `Constelación` for the demo account, tablet 960 x 600 dp and phone 411 x 923 dp, built in `src/components/mockups/` (`constellationGraph`, `canvas`, `parts`, `PhoneChrome`, `PhoneScreens`, `PhoneConstellation`, `TabletScreens`, `TabletChrome`); covers in `public/mockups/covers/`; `HomeMockup`, `AppMockup`, `PhoneShowcase` and the generated covers and avatar are deleted. Notes for T7: on the tablet `Cuaderno` screen the gesture bar crosses the title of the third page card and the `Nueva página` button covers the date of the second card; on the phone `Cuaderno` screen in Crema the tab bar sits over the third card's text with little separation; tablet constellation title `Tu constelación` to be checked against the app; the dev server can keep serving stale CSS after a scripted write to `globals.css`.
- L19 (2026-12-15, T7 handoff and final verification): T7 committed as `955c9b0` (Plans alignment and heading wrap, proof line stacking under `sm`, scrollspy trigger line and footer id, mobile menu active pill, footer gap, closing mark glow reduced, one h1 per page, hero on `ui/Starfield`, FAQ star rule generated from the list, `robots.txt` without `Host:`, real `README.md`, `scripts/posters.mjs`). Dismissed against the app at `9d940f31`: the Trust avatar `A` (`SettingsScreen.kt`), the tablet title `Tu constelación` (`GraphViewScreen.kt`) and the `Cuaderno` overlaps (`BookPagesScreen.kt`). Independent verifier over S1 to S11 at `955c9b0`: no blocker; S1 to S3, S5 to S9 and S11 met; S4 and S10 partial only for those two dismissed items and gradients inside device renders. Open, for the user: pin `@phosphor-icons/react` to exactly `2.1.10` (package.json and lock, not done); the `MobileApplication` offer has `price: 0` without `priceCurrency`; the no JavaScript showcase tablet poster looks cropped at its bottom edge; not verified: 834 px screenshots by the verifier, the GitHub Pages deployed build. Native review: only `8f8370f` and `79dd508` were reviewed; the other commits were not.
- L21 (2026-12-16, user request and evidence): the user asked, verbatim: "mira la documentacion de stars alike para que veas que cambiar o no, esta en notion". Read in Notion: the project page, `StarsAlike.com`, `Premium y facturación`, `Carrusel de funciones`, the published policy, change SA-136 and the plan `Guardado gratis en Drive y sincronización Premium (plan)`. One fact was out of date: the public support address is `soporte@starsalike.com` since 2026-12-15 (SA-136, it forwards to the old Gmail inbox), so `SUPPORT_EMAIL` and the quoted strings in S6 and S11 now use it. Confirmed unchanged: free limits (vault 3 pages per notebook, checked in `PremiumLimits.kt`; 3 background changes a day), 7 accents, 5 typefaces, 6 papers, the four Premium plans with prices shown by Google Play. Not applied, pending in the app: the approved plan (2026-12-09) makes sync between devices Premium only and adds a mode without an account and a free Google Drive backup; nothing is deployed, so the page still describes the released version. When version 2 ships, `Del teléfono a tu tablet`, the plan lists, the FAQ answers about account and connection, and the policy must change.
- L22 (2026-12-16, user corrections, verbatim): "dale, no te puedo decir todo yo:  esto [Image #2] no se sabe si es una tablet o un telefono, las proporciones estan mal y todo ademas de que si vas a mostrar algo de la app tiene que ser dinamico" · "la constelacion que se vea mas ordenada y de cerca para que se entienda mejor [Image #3]" · "[Image #4] haz una animacion con esto y cuando llegue al final que se convierta en un estrella y que se enlace a otras mas abajo, todas las animaciones de la pagina tienen que ser ultra suaves, premium y con las mejores practicas, ademas no pongas "[[" para crear enlaces, ahora mismo la app ya tiene un boton con un icono, si quieres busca el icono en el codigo de la app o algo, mira el codigo de la app o notion si quieres saber algo que necesites" · "[Image #5] esto esta outdated, hay que poner la nueva ui que hay ahora mismo en la app y quiero que pongas un ejemplo de la app con modo crema y modo normal" · "[Image #6] ademas en la tablet no se ve bien en el ejemplo que pusiste, hazlo mejor, como si fuera una s9+". Done (inline, by the parent): editor scene is a 1040 × 650 dp landscape tablet from `md` and a 411 × 923 dp phone below, playing a loop (`LiveSlashBlock`: hint, `/` menu, `h2`, heading typed) with the `/` key cap pressed by the same clock; constellation scene is a close up of three notebooks (`near` camera, whole names, stronger lines) on tablet and phone, with stars breathing and one page that keeps arriving (`bornId`); How it works: a light runs the line, becomes the end star and links to four stars further down (`data-comet`, `data-link`); `[[` replaced by the app's link button (`LinkButtonHint`, Material `Link` as in `PageFormatToolbar.kt`; tutorial string "toca el botón de enlace"); `TabletFrame` restyled after a Galaxy Tab S9+ (thin rim, even bezel, top keys); phone bar updated to the app's current code (`DashboardScreen.kt` at app `origin/main` 4ea67105): avatar in a toothed ring, two chevrons over the "+". Evidence: app Home is unchanged between 9d940f31 and 4ea67105 except overscroll, so the bar is the only still difference found. Checks: lint 0, tsc 0, build 0; captures at 1440, 834 and 390 with overflow 0 and no console errors; posters regenerated. Open: the showcase tablet screens are still drawn on a 960 × 600 dp canvas (an S9+ is about 1280 × 800 dp); hero, devices scene, Trust phone and vault vignette are still static.
- L23 (2026-12-16, user corrections, verbatim): "mas calidad, suave y busca las mejores opciones para simular calidad en animaciones y todo, usalo en toda la app para las animaciones" · "[Image #7] en esto mas calidad" (the steps sky) · "[Image #9] tiene que hacer la misma animacion de cambio de tema que la app" · "cuando [Image #10] cambio de seccion tienen que tener las respectivas animaciones de telefono o tablet cuando se cambia de seccion y el telefono se cambia hacia el lado tambien, todo suave y con las mejores practicas premium como te dije denante, todo desde ahora en adelante con eso" · "[Image #11] actualiza tambien el logo ya que hay otro y actualiza la animacion tambien al contruir el logo". Done (inline): motion tokens `--ease-spring`, `--ease-spring-bouncy` (real springs sampled into `linear()`), `--ease-breathe` (loops), `--ease-app` and `--ease-app-decelerate` (the app's FastOutSlowIn and EmphasizedDecelerate); loops, caret, key cap and menu moved onto them. Steps sky: full width branching constellation with glowing stars that land on a spring with a ripple, a comet with a tail on the line, a light that travels each link and returns every 10s. Showcase, from the app's code at `origin/main`: section change slides as `DashboardScreen.kt` does (phone sideways, tablet vertical, full screen travel, incoming fades with travel, outgoing gone by half way; 420ms here against the app's 260ms); theme change is `ThemeReveal.kt` (circle of light with a feathered edge over the old frame, 850ms, FastOutSlowIn; from the bottom centre, nearest the control); accent change cross fades 520ms. Logo: the inked launcher mark (`MarkGeometry.kt`, `ic_launcher_logo_dark.xml`): ink silhouettes with cut out faces and the star's solid side, in `BrandMark`, `ClosingMark`, `icon.svg`, `favicon.ico`, `apple-icon.png` and the share image; the closing mark is laid by a pen as the app's intro does (contours drawn from the spine, shapes fill, star rises from its lower point, takes its depth, lights land). Checks: lint 0, tsc 0, build 0; 1440, 834 and 390 with overflow 0 and no console errors. Open: scroll linked depth on the device scenes and a finer typing choreography in `LiveSlashBlock` were planned and not done.
- L24 (2026-12-16, user, verbatim): "haz lo que no alcanzaste a hacer" · "el hero tiene que tener las estrellas fugaces ocacionales que tiene la app, tienen que ser iguales a las de la app, mira el codigo si necesitas". Done (inline, commits `aaf22be` and the next): hero meteors ported from `ShootingStarsLayer.kt` Ambient look (`ui/ShootingStars`: one at a time, 18 to 32s apart, same speed, tail, halo, head dot and additive light; only the first comes after 2.5 to 5s); coded screens fade in over the hero captures (`hero/HeroLive`); tablet screens on the app's 1280 × 800 dp layout from `HomeScreen.kt` WideHomeContent and the notebook capture (seven notebooks, 62/38 row, Nota rápida card; constellation enlarged 1.2); devices scene with a coded phone and a line typed on it that arrives on the tablet and is saved (`mockups/LiveSync`); vault vignette as a 10s unlock loop; Settings with the app's current three row danger zone opening on reveal; editor block with soft typing, filtered rows and a sliding highlight; scroll driven depth on benefit scenes (`scroll-drift`, view timeline behind `@supports`, from `lg`). Checks: lint 0, tsc 0, build 0; 1440, 834, 390 overflow 0 and no console errors; reduced motion: nothing left hidden; no JavaScript: page complete (captures and posters stand in). Note: the dev server's Turbopack cache served stale CSS once; clearing `.next/dev` fixed it.
- L25 (2026-12-17, user, verbatim, on the vault vignette): "esto tiene que tener el mismo diseño de la app en las hojas y todo". Done (inline): the vignette's page is now the app's paper (`paper-grain`, serif italic title, accent strip as on the gallery's page card, Material lock glyphs) and its veil is the app's, ported from `VaultSpoilerModifier.kt`: one wandering ink dot per 9px cell over the writing (same hash, radius, drift and 9s turn; cell 4.5 CSS px at the scene's scale), dissolving into the text in 500ms FastOutSlowIn; the loop moved from CSS keyframes to a small state machine (veiled 3.4s, pressing 0.52s, open 5.6s) that runs only on screen with motion on. Without JavaScript the writing rests under a blur. Checks: lint 0, tsc 0, build 0; captures at 1440 and 390, no console errors.
- L26 (2026-12-18, user, verbatim): "vale, pr de todo, judment day al pr y merge". PR #3 opened. Judgment Day on `1f7930d`: two blind judges, no CRITICAL from either; terminal state approved. Two warnings from judge A were verified in the browser and fixed: the hero stagger never applied (theme animation values resolve `--rise-delay` on :root; computed delays were all 0s, now 80 to 400ms through an element level `animation-delay`), and the vault sheet rendered in Georgia instead of the app's Fraunces (now inside `device-render`). Left as info: reduced motion toggled mid view is read only on intersection in LiveSync and VaultVignette; `document.fonts.ready` relayout without a cancel flag; first IntersectionObserver record used; inline `subscribe` in `useMediaQuery`; asset scripts need `sharp`, not declared; no CI build on pull requests. Checks after the fixes: lint 0, tsc 0, build 0, production build served locally: overflow 0, no console errors.
- L27 (2026-12-18, user, verbatim): "arregla el como se ve en el telefono, quiero que la landing no sea tan larga la idea es que tenga las ideas core de la app y se muestren las features mas importantes". This supersedes the S6 section list: the page is now hero, tagline, benefits (four rows), showcase, plans, FAQ and final call. Done (inline, branch `feat/shorter-landing` from main): removed the three steps section and the privacy section with its Settings phone (privacy stays in the vault row, the FAQ and the policy link in the footer), and the "Cómo funciona" navigation link; FAQ from ten questions to six (account and languages folded into the devices answer); "También incluye" as a line of chips; on a phone the hero shows one centred phone running off the section instead of a clipped tablet behind it, and benefit rows sit closer. Measured: 390px from 13502 to 10268px, 1440px from 10612 to 8545px. Checks: lint 0, tsc 0, build 0; 1440, 834 and 390 overflow 0, no console errors. My call, not the user's wording: which sections to cut.
- L20 (2026-12-16, user request and direct pass): the user asked, verbatim: "continua, revisa que haz hecho bien, que haz hecho mal  y quiero que termines y la dejes hermosa la pagina, haz el codigo tu no un agente". This lifts the earlier rule that only agents write code. Pass written inline after reviewing the whole page at 390, 834 and 1440: `También incluye` rebuilt as a label plus four compact items on the benefit rows' column lines (it was four large empty cells); Trust text columns now start beside the heading (the left column had a void between the heading and its statement); the phone width devices scene shows only the tablet's paper, with the phone on the right (the sidebar was cut mid word on the left edge); key caps on phones sit on the faded edge of the constellation; the showcase tablet fades its last 44 dp so the gesture handle no longer crosses a line of text; posters regenerated with `scripts/posters.mjs`; `@phosphor-icons/react` pinned to exactly `2.1.10` in `package.json` and the lock; `priceCurrency: "USD"` added to the app offer. Checks: lint, tsc and build exit 0; no horizontal overflow and no console errors at the three widths.
- L13 (2026-12-15, evidence and decision): found current Spanish captures of the app with a demo account, taken 2026-11-26 (app HEAD `9d940f31`, v5.29, 2026-11-27). Compared with them, the landing is out of date or inaccurate: the hero and devices images show the owner's own avatar and notes, the retired `DIARIOS` labels, a Premium typeface and a retired calendar tab; the editor image is an empty page with the Lavanda accent; the coded constellation draws circles where the app draws four point stars (`GraphViewScreen.kt:2070`); the coded phone screens keep the calendar tab, `Tu constelación` and a cartoon avatar; text on paper uses Inter where the app uses its serif; the covers look generated. S10 added, S8 screens changed, and the former T5 split into T5 (imagery), T6 (showcase) and T7 (polish). Polish notes that said "T5" now belong to T7, except the ones S10 resolves.
- L5 (2026-12-14, decision): test first exception. The repo has no test runner and the change is presentational; adding a framework was not requested. Proof is lint, typecheck, static build and visual review.

- **L28** (2026-12-22) User, verbatim, six messages:
  - "quiero que en las animaciones de contelacion sean mas suaves y hagas un ejemplo de como la persona escribe, guarda y se crea el diario y se conecta con otros a los que menciona y muestra el paso a paso y el efecto de la bobeda quiero que se vea mas fiel al efecto que hay ahora en la app"
  - "telefono conectado por si necesitas hacer algo, ademas quiero que la seccion de cuadernos muestre los cuadernos, no dentro de un cuaderno, arregla eso"
  - "y quiero que tambien tenga la animacion de cuando el boton + cambia de icono, quiero que tenga la misma animacion que la app"
  - "y la constelacion en la parte de personalizacion como te dije antes quiero que arregles el tema de los cuadernos y quiero que en la constelacion pongas una animacion similar de como se crean las conexiones y todo, la idea esque el usuario pueda ver sus ideas entendibles y conectadas"
  - "todo esto que te digo tiene que ser con los mejores estandares de calidad posibles, quiero todo perfecto" / "que se vea suave, premium y hermoso"
  - "y porque xuxa a cada rato sale en la url "#premium" o cosas así, no quero que salgan esas cosas"

  Done on `feat/constellation-story`, inline. Sources read from the app's `origin/main` (`1df8d1f4`): `VaultSpoilerModifier.kt`, `DashboardScreen.kt` (PlusFabContent, PillTab), `PlusGlyphs.kt`, `BooksScreen.kt`, `MorphingButton.kt`.
  - Vault: the veil is a WebGL port of the app's ink dust (cell 3 dp, smear 7 × 3 dp, reveal 600 ms after 120 ms on FastOutSlowIn). Without WebGL or JavaScript the writing rests under a blur that clears on opening.
  - Constellation: `GraphSvg` gained `build` (notebooks, pages, tags, then links drawn in) for the showcase and `bornStage` for one page's story; the 12 s keyframe loop is gone. Benefits row 2 tells the story in the device (`constellationStory.ts`, `StorySheet.tsx`): write, mention with the link button, save, the sheet folds into its star, the star's lines and links are drawn; four named steps under the device (`StorySteps.tsx`).
  - Showcase: the middle tab is the Cuadernos library (`LibraryScreens.tsx`, phone and tablet); the phone render is live on wide screens too.
  - Chrome: the "+" makes the app's full turn with the glyph swap at the half turn; the pill's tint and bump; the rail's stars change smoothly.
  - Address: `CleanAnchors.tsx` follows section links without writing the fragment and strips one that arrives with the address; the scrollspy reads the remembered section instead.
  - Checks: lint 0, `tsc` 0, build 0; 1440, 834, 390: overflow 0, no console errors; reduced motion, no WebGL and no JavaScript looked at. Not verified: the veil's mid reveal frame by frame (software rendering was too slow to catch it), and the low resolution demo covers (222 px) are soft on the phone's library cards.

- **L29** (2026-12-22) User, verbatim: "haz lo que no quedo perfecto y abre live sv para ver ahora mismo como avanzas". The two open items of L28 are closed. The vault's reveal was shot frame by frame with the page clock slowed five times: the dust thins as the smear narrows and the writing resolves. The five soft covers (222 px) were replaced by 888 × 876 photos from Unsplash under its free licence (photo ids `u1QfqxhsrXQ` morning, `gb9jm1IGE1M` reading, `oathFTcFigc` letters, `L95xDkSSuWw` october, `-nz-GTuvyBw` projects), same file names and ratio; the showcase posters were regenerated. Lint 0, `tsc` 0, build 0.

- **L30** (2026-12-22) User, verbatim: "la animacion de la bobeda pulela para que no se vea pegada y que todo se vea suave" and "que los nodos de constelacion no esten tan juntos, que se vea mas bonito y entendible". Vault: the veil is laid once instead of at each change of phase (the CPU blur of the writing at the moment of unlocking cost frames of 50 to 117 ms), the writing comes into focus by crossing from a blurred copy to the sharp one (opacity only), locking gathers the dust back over 900 ms instead of snapping, and the ring and seal ease in every phase. Measured on the GPU through a whole cycle, three runs: 689 frames, longest 16.8 ms, no long animation frame. Constellation (showcase, tablet and phone): notebooks on staggered rows, pages fanned above their notebook, tags in the gaps between rows next to the notebooks they touch; in the whole sky a page's name now also gives way to any star it would cover. Close ups unchanged. Lint 0, `tsc` 0, build 0. Risk: none.

- **L31** (2026-12-22) User, verbatim: "la tablet en el hero tiene que ser tambien en la parte del incio". The hero's tablet now shows Inicio, as its phone does: the image is the showcase's poster of that screen (1600 × 1000, 96 KB instead of 184 KB) and the live layer is `TabletHome` with the rail on Inicio. Checked at 1440 and 834 with JavaScript and at 1440 without it: image and live render coincide; at 390 only the phone shows, as before. `tablet-cuaderno.webp` stays for `scripts/og-image.mjs`. Lint 0, `tsc` 0, build 0. Risk: none.

- **L32** (2026-12-23) User, verbatim: "Audita esta página y elimina patrones de AI slop (degradados genéricos, tarjetas iguales con íconos, emojis decorativos, copy vacío y pruebas inventadas). Mantén rutas, enlaces y accesibilidad; alinea tipografía, colores y botones a mi sistema de diseño y explica cada cambio." Audit of the page chrome (device renders keep the app's own look). Found clean: no background gradients (the only gradients are the hero heading text, masks and the app's paper inside device renders), no emojis, no testimonials, ratings or user counts, one typeface, sizes on the type scale, one accent. Removed: the hero eyebrow with its sparkle (it repeated the subheading's first sentence), the icon tile above each of the four feature titles, the four icon chips of "También incluye" (now a plain list), and the icon badges in the two plan headers. Copy: "Pago seguro con Google Play" became "El cobro lo gestiona Google Play". Button: the hover halo reads the accent token (`ring-accent/18`) instead of a hardcoded colour. Routes, anchors, ids, aria labels and headings unchanged. Checks: `tsc` 0, lint 0, build 0; 1440 and 390: overflow 0, no console errors, the five edited areas looked at in both.

- **L33** (2026-12-23) User, verbatim: "lo de "tambien incluye" y lista las cosas quiero que les hagas iconos custom con animaciones custom y todo" and "las cartas de gratis y premium me gustaria que las distingas de mejor manera". "También incluye" is now `benefits/AlsoIncluded.tsx`: four icons drawn for the page (a timer whose ring fills and rings, the widget being written, tags fanning on their eyelet, a medal whose star lands), each on its own loop once revealed (globals.css, "También incluye"); the markup is the resting drawing, so it is complete without JavaScript and under reduced motion. Plans: each card has a line under its name ("Lo esencial para escribir", "Todo lo de Gratis, y además"); Premium carries its own sky, a stronger accent edge and accent plus signs for what it adds, Gratis stays an outline with muted checks. Checks: `tsc` 0, lint 0, build 0; 1440 and 390: overflow 0, no page errors, both areas looked at in both widths.

- **L34** (2026-12-23) User, verbatim: "ve el diseño de la carta premium en la app en el telefono e inspirate de eso". Reference: the member card on the user's phone (Ajustes, then the Premium row; looked at only, nothing published from it) and `PremiumMemberCard.kt` on `origin/main`. The Premium plan card now takes that card's material: night sky `#12132E` to `#07070F` with its nebula, stars, the comet with the gold head, the turning seal with the four point star, the double gold rule (edge and a hairline 8 inside), the `STARSALIKE` wordmark in VT323, the name in Fraunces on ivory `#F8F1DC`, a dashed gold rule and gold four point stars as list marks; gold `#E5C07B` replaces turquoise inside it. Departures: the seal reads "PREMIUM · STARSALIKE" (a visitor is not a member) and turns slowly; the comet sits in the room the list leaves on the right. The card is treated as an object of the app, like a device render, so its sky gradient is the app's and not page chrome. Gratis got the same structure in the page's own type (stamp "Sin costo", name, line, hairline). Checks: `tsc` 0, lint 0, build 0; 1440 and 390: overflow 0, no page errors, card looked at in both.
