import type { RichText } from "./richText";
import { SUPPORT_EMAIL, SUPPORT_MAILTO } from "./site";

/**
 * The privacy policy as data, rendered by src/app/privacidad/page.tsx. This is
 * legal text, transcribed word for word from its approved version (S11 in
 * odd/tasks/premium-landing-redesign.md): change a sentence only when the
 * policy itself changes, and move PRIVACY_UPDATED with it, because the page
 * and the sitemap both read that date.
 *
 * `#eliminar-cuenta` is a public address: Google Play links to it for account
 * deletion. Keep that id.
 */
export type PolicyBlock =
  | { kind: "paragraph"; text: RichText }
  | { kind: "list"; items: readonly RichText[] };

export type PolicySection = {
  /** Anchor of the section, also used by the index next to the text. */
  id: string;
  heading: string;
  blocks: readonly PolicyBlock[];
};

export const PRIVACY_TITLE = "Política de privacidad";

/** Date of the text: as readers see it, and as a machine readable day. */
export const PRIVACY_UPDATED = {
  label: "26 de diciembre de 2026",
  iso: "2026-12-26",
} as const;

export const PRIVACY_SECTIONS: readonly PolicySection[] = [
  {
    id: "resumen",
    heading: "En pocas palabras",
    blocks: [
      {
        kind: "list",
        items: [
          [
            { text: "No vendemos tus datos", strong: true },
            " ni los usamos para publicidad.",
          ],
          [
            { text: "Ninguna otra cuenta puede leer lo que escribes.", strong: true },
            " No hay perfiles públicos.",
          ],
          [
            { text: "No usamos cifrado de extremo a extremo.", strong: true },
            " Tu contenido viaja y se guarda cifrado, pero nuestro equipo técnico podría acceder a él en ",
            { text: "tres casos concretos", href: "#acceso" },
            ".",
          ],
          [
            { text: "La app envía datos de uso", strong: true },
            ", nunca lo que escribes. Puedes desactivarlos en Ajustes.",
          ],
          [
            { text: "Puedes eliminar tu contenido o tu cuenta", strong: true },
            " ",
            { text: "cuando quieras", href: "#eliminar-cuenta" },
            ", desde la app o por correo.",
          ],
        ],
      },
    ],
  },
  {
    id: "alcance",
    heading: "Alcance y responsable",
    blocks: [
      {
        kind: "paragraph",
        text: [
          "Esta política explica qué datos tratan la aplicación Android Stars Alike y este sitio web, publicado en starsalike.com, y qué puedes decidir sobre ellos. El responsable del tratamiento es Stars Alike. Para consultas de privacidad puedes escribir a ",
          { text: SUPPORT_EMAIL, href: SUPPORT_MAILTO },
          ".",
        ],
      },
    ],
  },
  {
    id: "datos",
    heading: "Qué datos trata la aplicación",
    blocks: [
      {
        kind: "list",
        items: [
          [
            { text: "Cuenta:", strong: true },
            " tu correo, el nombre que muestras, un identificador de usuario y, si entras con Google o la añades, tu foto de perfil. Si entras con correo y contraseña, Firebase Authentication gestiona la contraseña y nosotros no podemos verla.",
          ],
          [
            { text: "Contenido:", strong: true },
            " cuadernos, páginas, etiquetas, enlaces, portadas, imágenes, logros y ajustes de apariencia. Al guardar una imagen, el servidor elimina sus metadatos, incluida la ubicación.",
          ],
          [
            { text: "Notas de voz:", strong: true },
            " si grabas una, el audio se guarda en la nube hasta que la borras. No lo transcribimos.",
          ],
          [
            { text: "Compras:", strong: true },
            " el producto, su vencimiento, el identificador de compra que emite Google Play y el correo verificado de tu cuenta. Google Play procesa el pago y nunca recibimos los datos de tu tarjeta.",
          ],
          [
            { text: "Uso de la app:", strong: true },
            " eventos como crear una página, usar el buscador o abrir la pantalla Premium, junto con tu identificador de usuario, tu dirección IP y datos técnicos como el modelo del teléfono y las versiones de Android y de la app. Nunca incluyen lo que escribes, tus títulos ni lo que buscas.",
          ],
          [
            { text: "Fallos:", strong: true },
            " si la app falla, se envía un informe con el error, el modelo del teléfono y las versiones de Android y de la app. Firebase lo recibe con un identificador de instalación, sin vincularlo a tu cuenta, y no se puede desactivar. PostHog lo recibe con tu identificador de usuario, y se desactiva junto con los datos de uso.",
          ],
          [
            { text: "Registros del servidor:", strong: true },
            " la dirección IP y el identificador de usuario de las solicitudes que recibimos, y contadores de uso por cuenta que frenan abusos.",
          ],
          [
            { text: "Mensajes de soporte:", strong: true },
            " si nos escribes, tu correo y lo que nos cuentes.",
          ],
        ],
      },
    ],
  },
  {
    id: "finalidad",
    heading: "Para qué los usamos",
    blocks: [
      {
        kind: "list",
        items: [
          "Crear tu cuenta, guardar lo que escribes y sincronizarlo entre tus dispositivos.",
          "Verificar y restaurar tus compras, y evitar fraudes.",
          "Proteger el servicio frente a abusos y corregir fallos.",
          "Entender qué partes de la app se usan, para mejorarlas.",
          "Responder a tus mensajes.",
        ],
      },
      {
        kind: "paragraph",
        text: "No creamos perfiles publicitarios. Si vives en el Espacio Económico Europeo o en el Reino Unido, la base legal es prestarte el servicio que nos pides. Para la seguridad, la prevención de fraudes, la corrección de fallos y los datos de uso, es nuestro interés legítimo, y puedes oponerte escribiéndonos.",
      },
    ],
  },
  {
    id: "acceso",
    heading: "Quién puede ver tu contenido",
    blocks: [
      {
        kind: "paragraph",
        text: "Las reglas del servidor impiden que otra cuenta lea o cambie lo tuyo. Tu contenido se cifra en tránsito y en reposo en servidores de Google, y Firebase App Check añade una señal más para verificar que las solicitudes vienen de la app.",
      },
      {
        kind: "paragraph",
        text: "No usamos cifrado de extremo a extremo: quien administra el servicio tiene la capacidad técnica de acceder al contenido. Solo lo haríamos para:",
      },
      {
        kind: "list",
        items: [
          "Resolver un problema técnico que nos hayas reportado y que no se pueda diagnosticar de otra forma.",
          "Cumplir una obligación legal.",
          "Investigar un problema de seguridad.",
        ],
      },
      {
        kind: "paragraph",
        text: "El bloqueo de la app y la bóveda protegen el acceso desde tu teléfono con la huella, el rostro o el bloqueo del dispositivo. No añaden otro cifrado en el servidor. Android hace la comprobación y la app solo recibe el resultado, nunca tus datos biométricos.",
      },
      {
        kind: "paragraph",
        text: "Ningún sistema es completamente infalible, por lo que revisamos y actualizamos las medidas de protección junto con la aplicación.",
      },
    ],
  },
  {
    id: "proveedores",
    heading: "Con quién los compartimos",
    blocks: [
      {
        kind: "paragraph",
        text: "Solo con los proveedores que hacen funcionar la app. Cada uno recibe lo que necesita para su parte.",
      },
      {
        kind: "list",
        items: [
          [
            { text: "Google Firebase:", strong: true },
            " guarda tu cuenta, tu contenido, tus imágenes y tus notas de voz, ejecuta nuestras funciones de servidor, protege la app y recibe los informes de fallos.",
          ],
          [
            { text: "Google Play:", strong: true },
            " distribuye la app, procesa los pagos y nos confirma las compras. Para vincular una compra a tu cuenta le enviamos un código derivado de tu identificador.",
          ],
          [
            { text: "PostHog:", strong: true },
            " recibe los datos de uso de la app y los informes de fallos.",
          ],
          [
            { text: "Unsplash:", strong: true },
            " cuando buscas una portada, nuestro servidor le envía lo que buscas sin decirle quién eres. Tu teléfono descarga las fotos directamente de Unsplash, que recibe tu dirección IP.",
          ],
          [
            { text: "Google Fonts:", strong: true },
            " recibe tu dirección IP cuando la app descarga una tipografía.",
          ],
        ],
      },
      {
        kind: "paragraph",
        text: "Si pegas en una página la dirección de una imagen o de un sitio, tu teléfono la pide directamente a ese sitio, que recibe tu dirección IP.",
      },
      {
        kind: "paragraph",
        text: "Firebase y PostHog tratan estos datos en Estados Unidos. También podríamos entregar información si una ley o una autoridad competente nos obliga.",
      },
    ],
  },
  {
    id: "permisos",
    heading: "Permisos del teléfono",
    blocks: [
      {
        kind: "list",
        items: [
          [
            { text: "Micrófono:", strong: true },
            " para grabar notas de voz. Se pide la primera vez que grabas.",
          ],
          [
            { text: "Notificaciones:", strong: true },
            " para el aviso diario de escritura y el temporizador de Enfoque.",
          ],
        ],
      },
      {
        kind: "paragraph",
        text: "La app no pide acceso a tu ubicación, tus contactos, tu cámara ni tu galería. Cuando añades una imagen, el selector de Android entrega solo la que eliges.",
      },
    ],
  },
  {
    id: "telefono",
    heading: "Qué queda en tu teléfono",
    blocks: [
      {
        kind: "paragraph",
        text: "Para funcionar sin conexión, la app guarda en el teléfono una copia de tus páginas, imágenes y notas de voz, incluidas las páginas en bóveda. También guarda tus preferencias, tus horas de aviso y tus sesiones de Enfoque. Nada de esto entra en la copia de seguridad de Android.",
      },
      {
        kind: "paragraph",
        text: "Al cerrar sesión se borra la copia de tu contenido. Si quedan cambios sin sincronizar, el texto se conserva para no perderlos y se envía cuando vuelves a entrar.",
      },
    ],
  },
  {
    id: "conservacion",
    heading: "Cuánto tiempo los conservamos",
    blocks: [
      {
        kind: "list",
        items: [
          [
            { text: "Cuenta y contenido:", strong: true },
            " mientras mantengas la cuenta o hasta que los borres.",
          ],
          [
            { text: "Copias de seguridad de Google:", strong: true },
            " lo que borras puede tardar hasta 180 días en desaparecer por completo de sus sistemas.",
          ],
          [
            { text: "Informes de fallos:", strong: true },
            " 90 días.",
          ],
          [
            { text: "Registros del servidor:", strong: true },
            " 30 días.",
          ],
          [
            { text: "Registro de compras:", strong: true },
            " sin plazo, aunque elimines la cuenta. Sirve para evitar fraudes y para restaurar tu compra.",
          ],
          [
            { text: "Datos de uso:", strong: true },
            " eliminar la cuenta no los borra de PostHog. Escríbenos y los borraremos.",
          ],
        ],
      },
    ],
  },
  {
    id: "eliminar-cuenta",
    heading: "Eliminar tu cuenta o tu contenido",
    blocks: [
      {
        kind: "list",
        items: [
          [
            { text: "Desde la app:", strong: true },
            " Ajustes › Zona peligrosa › Eliminar cuenta. Te pediremos confirmar tu identidad.",
          ],
          [
            { text: "Sin la app:", strong: true },
            " escribe desde el correo de tu cuenta a ",
            { text: SUPPORT_EMAIL, href: `${SUPPORT_MAILTO}?subject=Eliminaci%C3%B3n%20de%20cuenta` },
            " con el asunto «Eliminación de cuenta». Respondemos en un máximo de 30 días.",
          ],
          [
            { text: "Qué se borra:", strong: true },
            " tu cuenta, tu perfil, tus cuadernos, páginas, imágenes, notas de voz, logros y ajustes.",
          ],
          [
            { text: "Qué se conserva:", strong: true },
            " si compraste Premium, el registro de la compra, con tu identificador de usuario, el producto y tu correo verificado. También una marca con el identificador de la cuenta eliminada, que impide que una sesión antigua vuelva a escribir en ella.",
          ],
          [
            { text: "Solo tu contenido:", strong: true },
            " Ajustes › Zona peligrosa › Borrar toda mi actividad elimina lo que has guardado y mantiene tu cuenta activa.",
          ],
        ],
      },
      {
        kind: "paragraph",
        text: "Eliminar la cuenta no cancela una suscripción Premium. Cancélala antes en Google Play.",
      },
    ],
  },
  {
    id: "derechos",
    heading: "Tus derechos",
    blocks: [
      {
        kind: "paragraph",
        text: [
          "Vivas donde vivas, puedes pedirnos ver tus datos, corregirlos, borrarlos o recibir una copia, y puedes oponerte a un uso concreto. Escribe desde el correo de tu cuenta a ",
          { text: SUPPORT_EMAIL, href: SUPPORT_MAILTO },
          " y respondemos en un máximo de 30 días.",
        ],
      },
      {
        kind: "paragraph",
        text: "En la app también puedes desactivar los datos de uso en Ajustes › La app › Compartir datos de uso, revisar los permisos desde Android, enviar el texto de una página a otra app y, con Premium, exportarla a PDF.",
      },
      {
        kind: "paragraph",
        text: "Si crees que no hemos tratado bien tus datos, puedes reclamar ante la autoridad de protección de datos de tu país.",
      },
    ],
  },
  {
    id: "menores",
    heading: "Menores de edad",
    blocks: [
      {
        kind: "paragraph",
        text: "Stars Alike no está dirigida a menores de 13 años y no recopilamos sus datos de forma intencionada. Si sabes que un menor de esa edad nos ha dado datos personales, escríbenos y los eliminaremos.",
      },
    ],
  },
  {
    id: "sitio",
    heading: "Este sitio web",
    blocks: [
      {
        kind: "paragraph",
        text: "Este sitio es estático y no incorpora analítica, cookies de seguimiento ni perfilado. Lo aloja GitHub Pages: GitHub puede registrar la dirección IP y datos técnicos de la solicitud para servir las páginas y proteger el servicio.",
      },
    ],
  },
  {
    id: "cambios",
    heading: "Cambios en esta política",
    blocks: [
      {
        kind: "paragraph",
        text: "Podemos actualizar esta política cuando cambien las funciones, los proveedores o la ley. Publicaremos aquí la nueva fecha y, si el cambio es importante, avisaremos dentro de la aplicación.",
      },
    ],
  },
];
