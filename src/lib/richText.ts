/**
 * RichText: copy kept as data. A plain string, or a sequence of parts when a
 * sentence needs an inline link or an emphasized lead. The FAQ and the privacy
 * policy are written in it, so the same source renders the page
 * (src/components/ui/RichText.tsx) and yields plain text for structured data.
 *
 *   "Sí."
 *   ["Escribe a ", { text: "hola@ejemplo.com", href: "mailto:…" }, "."]
 *   [{ text: "Cuenta:", strong: true }, " el identificador de usuario."]
 *
 * Parts are joined exactly as written: put the spaces inside the strings.
 */
export type RichTextPart =
  | string
  | { text: string; href: string }
  | { text: string; strong: true };

export type RichText = string | readonly RichTextPart[];

/** The sentence a reader sees, without markup. */
export function plainText(content: RichText): string {
  if (typeof content === "string") return content;
  return content.map((part) => (typeof part === "string" ? part : part.text)).join("");
}
