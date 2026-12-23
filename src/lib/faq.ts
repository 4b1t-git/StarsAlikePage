import type { RichText } from "./richText";

export type FaqItem = { question: string; answer: RichText };

const PREMIUM = { text: "Premium", href: "#premium" } as const;

/**
 * The ten questions of S6 item 8, word for word. One source for the visible
 * list (sections/Faq.tsx) and for the FAQPage JSON-LD
 * (lib/structuredData.ts), so the two can never say different things.
 */
export const FAQ: readonly FaqItem[] = [
  {
    question: "¿Stars Alike es gratis?",
    answer: [
      "Sí. Puedes crear cuadernos y páginas sin límite sin pagar. ",
      PREMIUM,
      " añade opciones de personalización y comodidad, como exportar a PDF, la bóveda sin límite, el tema Crema y más colores, tipografías y papeles.",
    ],
  },
  {
    question: "¿Cuánto cuesta Premium?",
    answer:
      "Los planes y sus precios están dentro de la app, en tu moneda. Escribir es gratis, así que puedes usarla el tiempo que quieras y decidir después.",
  },
  {
    question: "¿En qué dispositivos funciona?",
    answer:
      "En teléfonos y tablets con Android 8.0 o superior, en español y en inglés. Inicias sesión con Google o con tu correo y tus cuadernos te siguen de un dispositivo a otro.",
  },
  {
    question: "¿Funciona sin conexión?",
    answer:
      "Necesitas conexión para iniciar sesión. Después puedes seguir escribiendo sin red y tus cambios se sincronizan cuando vuelve la conexión.",
  },
  {
    question: "¿Quién puede ver mis notas?",
    answer: [
      "Tus notas no se publican en ningún sitio: no hay feed ni perfiles públicos. El contenido se cifra en tránsito y en reposo en servidores de Google. No usamos cifrado de extremo a extremo, así que el equipo técnico podría acceder al contenido en casos contados, como resolver un fallo que reportes. Los explicamos en la ",
      { text: "política de privacidad", href: "/privacidad#acceso" },
      ".",
    ],
  },
  {
    question: "¿Puedo sacar mis notas de la app?",
    answer: [
      "Sí. Puedes enviar el texto de cualquier página a otra app y, con ",
      PREMIUM,
      ", exportarla a PDF con su papel y su tipografía.",
    ],
  },
];
