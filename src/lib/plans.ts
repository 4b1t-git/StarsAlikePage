/**
 * What each plan includes, word for word as the Plans section lists it. One
 * source for the visible lists (sections/Plans.tsx) and for the plain text
 * summary of the site (app/llms.txt), so the two can never say different
 * things. No prices: Google Play shows them in the visitor's currency.
 */
export const FREE_PLAN = [
  "Cuadernos y páginas sin límite",
  "Editor por bloques",
  "Bóveda para 3 páginas por cuaderno",
  "Tema Cosmos y acento Turquesa",
  "Tipografía Editorial",
  "Papeles Grano y Liso",
  "Fotos por enlace",
  "3 cambios de fondo al día",
] as const;

export const PREMIUM_PLAN = [
  "Bóveda sin límite",
  "Exportar a PDF con su papel y su tipografía",
  "Fotos desde tu galería",
  "Notas de voz",
  "Tema Crema",
  "6 colores de acento más",
  "4 tipografías más",
  "4 texturas de papel más",
  "Cambios de fondo sin límite",
  "Más logros",
] as const;
