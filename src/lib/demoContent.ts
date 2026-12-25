/**
 * The demo account that every device render on the page shares (S10), so a
 * visitor follows one person's notebooks from the hero to the last section.
 * Transcribed from the seed of the Play listing captures and checked against
 * them: the texts, dates, tags and figures are the ones those captures show.
 *
 * Content only, no layout: coded renders (EditorMockup, ConstellationMockup
 * and the showcase) decide how to draw it. Everything is in Spanish because it
 * is what the app shows; the identifiers are ours.
 */

/**
 * The eight tags with the color of their dot. The app hashes the tag's name
 * into its tag palette, so a tag keeps its color everywhere.
 */
export const DEMO_TAGS = {
  gratitud: "#6c7aa6",
  viajes: "#9d8fc2",
  fotografía: "#d6b57a",
  familia: "#6c7aa6",
  ideas: "#8fb2c2",
  naturaleza: "#d6b57a",
  sueños: "#9d8fc2",
  libros: "#c2a68f",
} as const;

export type DemoTag = keyof typeof DEMO_TAGS;

/** A run of text, or an internal link shown with the title of its target. */
export type DemoInline = string | { link: string };

type PageShape = {
  id: string;
  title: string;
  /** Day the page was written, ISO. */
  date: string;
  tags: readonly DemoTag[];
  paragraphs: ReadonlyArray<readonly DemoInline[]>;
  /** In the vault: its title and text are always shown veiled. */
  locked?: true;
};

type NotebookShape = {
  id: string;
  title: string;
  created: string;
  /** Last change, as the notebook cards show it ("3 PÁG · 21 NOV"). */
  edited: string;
  /** Color of the notebook's star; its pages take the same one. */
  hue: string;
  /**
   * Cover photo in `public/mockups`, cut from the listing captures above the
   * title the app prints on it, with its width over height. A notebook without
   * one is drawn as the app draws a coverless notebook: a dark card with a star.
   */
  cover?: { file: string; aspect: number };
  pages: readonly PageShape[];
};

/** Newest change first, the order of "Últimos cuadernos" in the app. */
export const DEMO_NOTEBOOKS = [
  {
    id: "kyoto",
    title: "Kioto en otoño",
    created: "2026-10-14",
    edited: "2026-11-21",
    hue: "#cf857d",
    cover: { file: "covers/kyoto.webp", aspect: 506 / 864 },
    pages: [
      {
        id: "walking",
        title: "Lo que aprendí caminando",
        date: "2026-10-21",
        tags: ["gratitud", "viajes"],
        paragraphs: [
          [
            "Caminar sin mapa me enseñó más que cualquier guía. Perderse también es una forma de llegar.",
          ],
          [
            "Después de ",
            { link: "temple" },
            " me senté en un banco y escribí esto con las manos frías.",
          ],
          ["Gracias por los días lentos."],
        ],
      },
      {
        id: "temple",
        title: "El templo de las mil puertas",
        date: "2026-10-20",
        tags: ["viajes", "fotografía"],
        paragraphs: [
          [
            "Fushimi Inari al amanecer: miles de torii naranjas y nadie en el camino. Subí hasta que las piernas no dieron más.",
          ],
          ["Lo empecé en ", { link: "firstday" }, " y hoy entendí por qué la gente vuelve."],
        ],
      },
      {
        id: "firstday",
        title: "Primer día en Kioto",
        date: "2026-10-18",
        tags: ["viajes"],
        paragraphs: [
          [
            "Llegué con la lluvia y el olor a té verde. Las callejuelas de Gion estaban en silencio, con los faroles ya encendidos.",
          ],
          [
            "Esta noche escribo desde una habitación diminuta sobre una tienda de tofu. Mañana, las puertas.",
          ],
        ],
      },
    ],
  },
  {
    id: "sea",
    title: "Cartas al mar",
    created: "2026-06-20",
    edited: "2026-11-20",
    hue: "#78a4b0",
    pages: [
      {
        id: "sea1",
        title: "Cartas al mar",
        date: "2026-06-21",
        tags: ["naturaleza"],
        paragraphs: [["Le escribo al mar porque nunca interrumpe."]],
      },
      {
        id: "unsaid",
        title: "Lo que nunca dije",
        date: "2026-11-20",
        tags: ["familia"],
        paragraphs: [],
        locked: true,
      },
    ],
  },
  {
    id: "morning",
    title: "Páginas matutinas",
    created: "2026-05-25",
    edited: "2026-11-16",
    hue: "#a0cf7d",
    cover: { file: "covers/morning.webp", aspect: 222 / 219 },
    pages: [
      {
        id: "alarm",
        title: "Antes de la alarma",
        date: "2026-05-25",
        tags: ["ideas"],
        paragraphs: [
          [
            "Tres páginas, sin reglas. Hoy: la luz, el piano del vecino y una lista de pequeñas valentías.",
          ],
        ],
      },
      {
        id: "skylight",
        title: "Lluvia en el tragaluz",
        date: "2026-06-30",
        tags: ["naturaleza"],
        paragraphs: [["La lluvia marca el ritmo. Escribo más lento, y mejor."]],
      },
      {
        id: "tuesday",
        title: "Un martes tranquilo",
        date: "2026-09-09",
        tags: ["gratitud"],
        paragraphs: [["No pasó nada, y fue precioso."]],
      },
      {
        id: "week",
        title: "Notas para una semana nueva",
        date: "2026-11-16",
        tags: ["ideas"],
        paragraphs: [["Planear menos, fijarme más. Empezar por ", { link: "promises" }, "."]],
      },
    ],
  },
  {
    id: "reading",
    title: "Notas de lectura",
    created: "2026-06-05",
    edited: "2026-11-05",
    hue: "#cac2a5",
    cover: { file: "covers/reading.webp", aspect: 222 / 219 },
    pages: [
      {
        id: "novels",
        title: "Sobre las novelas lentas",
        date: "2026-06-06",
        tags: ["libros"],
        paragraphs: [["Los mejores libros te piden caminar a su ritmo."]],
      },
      {
        id: "poems",
        title: "Poemas para leer dos veces",
        date: "2026-08-15",
        tags: ["libros"],
        paragraphs: [["Mary Oliver en la mañana, Neruda en la noche."]],
      },
      {
        id: "quotes",
        title: "Frases que subrayé",
        date: "2026-11-05",
        tags: ["libros", "ideas"],
        paragraphs: [
          [
            "«Presta atención. Asómbrate. Cuéntalo.» Justo por eso guardo ",
            { link: "light" },
            ".",
          ],
        ],
      },
    ],
  },
  {
    id: "letters",
    title: "Cartas a mi yo del futuro",
    created: "2026-06-02",
    edited: "2026-11-02",
    hue: "#ba6d83",
    cover: { file: "covers/letters.webp", aspect: 222 / 219 },
    pages: [
      {
        id: "dear2030",
        title: "Querido yo de 2030",
        date: "2026-11-02",
        tags: ["familia"],
        paragraphs: [
          [
            "Ojalá sigas caminando despacio. Relee ",
            { link: "walking" },
            " cuando los días te apuren.",
          ],
          ["Y llama a la abuela los domingos, aunque no haya nada nuevo que contar."],
        ],
      },
      {
        id: "birthday",
        title: "En mis 30 años",
        date: "2026-08-09",
        tags: ["gratitud"],
        paragraphs: [
          ["Treinta velas y un solo deseo: conservar la curiosidad y perder la prisa."],
        ],
      },
      {
        id: "promises",
        title: "Pequeñas promesas",
        date: "2026-09-15",
        tags: ["ideas"],
        paragraphs: [
          ["Leer más en papel. Cocinar los viernes. Escribir una línea honesta cada noche."],
        ],
      },
    ],
  },
  {
    id: "october",
    title: "Cielo de octubre",
    created: "2026-10-01",
    edited: "2026-10-29",
    hue: "#b1cf7d",
    cover: { file: "covers/october.webp", aspect: 222 / 219 },
    pages: [
      {
        id: "meteors",
        title: "Mirando las Oriónidas",
        date: "2026-10-21",
        tags: ["naturaleza"],
        paragraphs: [
          ["Once meteoros antes de medianoche. Pedí el mismo deseo once veces."],
        ],
      },
      {
        id: "cold",
        title: "Primera noche fría",
        date: "2026-10-29",
        tags: ["gratitud"],
        paragraphs: [
          ["Manta, té y un libro que tenía guardado. La estación cambió mientras leía."],
        ],
      },
    ],
  },
  {
    id: "projects",
    title: "Proyectos",
    created: "2026-05-26",
    edited: "2026-10-25",
    hue: "#b9c686",
    cover: { file: "covers/projects.webp", aspect: 222 / 219 },
    pages: [
      {
        id: "garden",
        title: "Huerto en el balcón",
        date: "2026-09-02",
        tags: ["ideas", "naturaleza"],
        paragraphs: [["Albahaca, menta y una tomatera testaruda. Regar antes de las 9."]],
      },
      {
        id: "zine",
        title: "Un pequeño fanzine de fotos",
        date: "2026-09-28",
        tags: ["ideas", "fotografía"],
        paragraphs: [
          ["Veinte páginas en blanco y negro. Empezar con ", { link: "windows" }, "."],
        ],
      },
      {
        id: "ceramics",
        title: "Clase de cerámica",
        date: "2026-10-25",
        tags: ["ideas"],
        paragraphs: [["Primer cuenco: torcido, perfecto."]],
      },
    ],
  },
  {
    id: "stories",
    title: "Historias",
    created: "2026-08-01",
    edited: "2026-10-11",
    hue: "#b07891",
    pages: [
      {
        id: "lighthouse",
        title: "La guardiana del faro",
        date: "2026-08-02",
        tags: ["ideas"],
        paragraphs: [
          [
            "Mantenía la luz encendida para barcos que ya no venían, y una noche uno llegó.",
          ],
        ],
      },
      {
        id: "map",
        title: "El mapa sin nombres",
        date: "2026-10-11",
        tags: ["ideas", "viajes"],
        paragraphs: [["Un cuento corto que empezó en ", { link: "walking" }, "."]],
      },
    ],
  },
  {
    id: "dreams",
    title: "Diario de sueños",
    created: "2026-05-25",
    edited: "2026-10-07",
    hue: "#9463c5",
    pages: [
      {
        id: "library",
        title: "La biblioteca infinita",
        date: "2026-05-27",
        tags: ["sueños"],
        paragraphs: [
          ["Los estantes subían hasta las nubes y todos los libros tenían mi letra."],
        ],
      },
      {
        id: "flying",
        title: "Volando sobre la casa antigua",
        date: "2026-06-14",
        tags: ["sueños", "familia"],
        paragraphs: [["Veía el jardín desde arriba, con el limonero justo donde estaba."]],
      },
      {
        id: "ocean",
        title: "Una puerta en el océano",
        date: "2026-08-03",
        tags: ["sueños"],
        paragraphs: [
          [
            "Una puerta azul flotando sobre las olas. Sentí que ",
            { link: "sea1" },
            " me había respondido.",
          ],
        ],
      },
      {
        id: "stairs",
        title: "Escaleras de estrellas",
        date: "2026-10-07",
        tags: ["sueños"],
        paragraphs: [["Cada escalón se encendía al tocarlo. Desperté antes de llegar arriba."]],
      },
    ],
  },
  {
    id: "sunsets",
    title: "Atardeceres que guardo",
    created: "2026-07-10",
    edited: "2026-10-02",
    hue: "#8fbd9a",
    pages: [
      {
        id: "harbor",
        title: "Atardecer sobre el puerto",
        date: "2026-07-12",
        tags: ["naturaleza", "fotografía"],
        paragraphs: [
          ["Naranja, después rosa, después un azul tan profundo que parecía un sonido."],
        ],
      },
      {
        id: "rooftop",
        title: "Azotea, fines de agosto",
        date: "2026-08-28",
        tags: ["gratitud"],
        paragraphs: [["Amigos, sandía fría y la última tarde cálida del año."]],
      },
      {
        id: "desert",
        title: "Camino del desierto",
        date: "2026-10-02",
        tags: ["viajes", "naturaleza"],
        paragraphs: [
          [
            "El cielo se volvió violeta sobre el salar, dos semanas antes de ",
            { link: "firstday" },
            ".",
          ],
        ],
      },
    ],
  },
  {
    id: "recipes",
    title: "Recetas de casa",
    created: "2026-07-25",
    edited: "2026-09-21",
    hue: "#a5c8ca",
    pages: [
      {
        id: "soup",
        title: "La sopa de lentejas de mamá",
        date: "2026-07-26",
        tags: ["familia"],
        paragraphs: [["Primero el comino, después la cebolla. Nunca apurar las lentejas."]],
      },
      {
        id: "bread",
        title: "Pan de domingo",
        date: "2026-09-21",
        tags: ["familia", "gratitud"],
        paragraphs: [["Harina sobre la mesa, música puesta y la casa entera tibia."]],
      },
    ],
  },
  {
    id: "unforgettable",
    title: "Inolvidable",
    created: "2026-05-30",
    edited: "2026-09-08",
    hue: "#caa5b3",
    pages: [
      {
        id: "concert",
        title: "El concierto bajo la lluvia",
        date: "2026-06-08",
        tags: ["gratitud"],
        paragraphs: [["Empapados, cantando, completamente felices."]],
      },
      {
        id: "letter",
        title: "La carta de la abuela",
        date: "2026-09-08",
        tags: ["familia"],
        paragraphs: [
          ["Su letra, sus bromas, sus recetas. Ahora vive junto a ", { link: "dear2030" }, "."],
        ],
      },
    ],
  },
  {
    id: "looking",
    title: "El arte de mirar",
    created: "2026-07-01",
    edited: "2026-08-21",
    hue: "#d8979a",
    pages: [
      {
        id: "light",
        title: "Luz de la mañana sobre la mesa",
        date: "2026-07-03",
        tags: ["fotografía"],
        paragraphs: [
          [
            "Café, un vaso de agua y la luz cortando ambos por la mitad. Algunas mañanas son una naturaleza muerta.",
          ],
        ],
      },
      {
        id: "strangers",
        title: "Caras en el tren",
        date: "2026-07-19",
        tags: ["ideas"],
        paragraphs: [
          ["Cada persona del tren de las 8:10 lleva una historia. Hoy intenté adivinar tres."],
        ],
      },
      {
        id: "windows",
        title: "Ventanas encendidas de noche",
        date: "2026-08-21",
        tags: ["fotografía", "naturaleza"],
        paragraphs: [
          [
            "Desde el puente, la ciudad parece un ",
            { link: "harbor" },
            " que se olvidó de terminar.",
          ],
        ],
      },
    ],
  },
  {
    id: "patagonia",
    title: "Viaje a la Patagonia",
    created: "2026-01-12",
    edited: "2026-01-20",
    hue: "#a09ed1",
    pages: [
      {
        id: "fitzroy",
        title: "Amanecer en el Fitz Roy",
        date: "2026-01-15",
        tags: ["viajes", "naturaleza"],
        paragraphs: [
          ["Las cumbres se pusieron rojas durante cuatro minutos. Nadie dijo una palabra."],
        ],
      },
      {
        id: "wind",
        title: "El viento que nunca para",
        date: "2026-01-17",
        tags: ["viajes"],
        paragraphs: [["Aquí el viento es una persona. Tiene opiniones."]],
      },
      {
        id: "glacier",
        title: "Escuchando un glaciar",
        date: "2026-01-20",
        tags: ["viajes", "naturaleza"],
        paragraphs: [
          [
            "El hielo crujía como un trueno. Pensé toda la tarde en ",
            { link: "ocean" },
            ".",
          ],
        ],
      },
    ],
  },
] as const satisfies readonly NotebookShape[];

export type DemoNotebookId = (typeof DEMO_NOTEBOOKS)[number]["id"];
export type DemoPageId = (typeof DEMO_NOTEBOOKS)[number]["pages"][number]["id"];
export type DemoNotebook = NotebookShape & { id: DemoNotebookId };
export type DemoPage = PageShape & { id: DemoPageId; notebook: DemoNotebook };

/** Every page of the account, each with the notebook it belongs to. */
export const DEMO_PAGES: readonly DemoPage[] = (
  DEMO_NOTEBOOKS as readonly DemoNotebook[]
).flatMap((notebook) =>
  notebook.pages.map((page) => ({ ...page, id: page.id as DemoPageId, notebook })),
);

const pageById = new Map<string, DemoPage>(DEMO_PAGES.map((page) => [page.id, page]));

export function demoNotebook(id: DemoNotebookId): DemoNotebook {
  return (DEMO_NOTEBOOKS as readonly DemoNotebook[]).find((notebook) => notebook.id === id)!;
}

export function demoPage(id: DemoPageId): DemoPage {
  return pageById.get(id)!;
}

/** A notebook's pages, newest first as the notebook lists them, each with its notebook. */
export function demoPagesOf(id: DemoNotebookId): DemoPage[] {
  return DEMO_PAGES.filter((page) => page.notebook.id === id);
}

/** Title an inline link shows: the title of the page it opens. */
export function demoLinkTitle(link: string): string {
  return pageById.get(link)?.title ?? link;
}

/** Pages this page links to ("Referencias" in the app's page sidebar). */
export function demoLinksFrom(id: DemoPageId): DemoPage[] {
  return demoPage(id)
    .paragraphs.flat()
    .flatMap((run) => (typeof run === "string" ? [] : [pageById.get(run.link)!]));
}

/** Pages that link here ("Se referencia en"), in the order the app lists them. */
export function demoBacklinksTo(id: DemoPageId): DemoPage[] {
  return DEMO_PAGES.filter((page) => demoLinksFrom(page.id).some((target) => target.id === id));
}

/** The account holder and the figures the app shows for the account. */
export const DEMO_ACCOUNT = {
  name: "Alex",
  monogram: "AL",
  /** The profile photo (public/mockups): a figure under the Milky Way. */
  photo: "avatar.webp",
  notebooks: 14,
  pages: 39,
  words: 544,
  tags: 8,
} as const;

/** What Inicio says on the day of the captures, a Thursday. */
export const DEMO_HOME = {
  weekday: "jueves",
  day: 26,
  month: "noviembre",
  greeting: "Buenos días",
  /** The line under the greeting where nothing can be drawn (the server,
      the stills). The renders draw one of DEMO_HOME_LINES per page load. */
  line: "Nadie ha escrito nada hoy todavía. Empieza tú.",
  /** The page "Continuar escribiendo" offers. */
  resume: "walking",
} as const satisfies { resume: DemoPageId } & Record<string, unknown>;

/** The app's morning lines, word for word (res/values/strings.xml,
    `home_morning_lines`): the greeting is "Buenos días". The coffee lines are
    left out, as the app shows them only with their setting on. */
export const DEMO_HOME_LINES = [
  "Una página en blanco es una posibilidad infinita.",
  "El día no se va a documentar solo.",
  "Hoy es un buen día para una primera palabra.",
  "Tus pensamientos llamaron. Quieren ser una nota.",
  "¡Ten un día increíble! ✨",
  "Que hoy sea un gran día.",
  "El silencio de la mañana todavía no tiene forma de palabras.",
  "Nadie ha escrito nada hoy todavía. Empieza tú.",
  "La mañana llegó sin instrucciones.",
  "Aún no ha pasado nada. Qué buen punto de partida.",
  "Buenos días a ti y a lo que estés por pensar.",
  "Lo primero que pienses hoy merece un lugar.",
  "Antes del ruido, unas palabras.",
  "¿Qué soñaste? Anótalo antes de que se borre.",
  "El día empieza despacio. Tú también puedes.",
  "Unas palabras ahora y el resto del día ya tiene título.",
  "Hoy todavía está en blanco. Mejor así.",
  "La luz entra de lado y las ideas también.",
  "Escribe el plan o escribe las ganas. Las dos cosas sirven.",
  "Estrenar día tiene algo de estrenar cuaderno.",
] as const;

const MONTHS = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "sep",
  "oct",
  "nov",
  "dic",
];

/** "2026-10-21" as the app writes it: "21 oct" ("05 nov" keeps its zero). */
export function demoDate(iso: string): string {
  const [, month, day] = iso.split("-");
  return `${day} ${MONTHS[Number(month) - 1]}`;
}
