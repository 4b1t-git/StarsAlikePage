import { FAQ } from "@/lib/faq";
import { ALSO_INCLUDED, FEATURES } from "@/lib/features";
import { FREE_PLAN, PREMIUM_PLAN } from "@/lib/plans";
import { plainText } from "@/lib/richText";
import { PLAY_STORE_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

// Rendered once at build time; required by `output: "export"`.
export const dynamic = "force-static";

/**
 * /llms.txt: the site as one plain text file for language models and other
 * readers that take no markup (the llmstxt.org layout: a title, a summary in
 * a quote, then sections of prose and links). Everything in it is built from
 * what the page shows, so it cannot drift from the page.
 */
export function GET() {
  const list = (items: readonly string[]) => items.map((item) => `- ${item}`).join("\n");
  const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

${SITE_NAME} es una app de notas y cuadernos para teléfonos y tablets con Android 8.0 o superior, en español y en inglés. Se descarga en Google Play.

## Funciones

${FEATURES.map(({ title, text }) => `- ${title}: ${text}`).join("\n")}

También incluye:

${list(ALSO_INCLUDED)}

## Plan Gratis

${list(FREE_PLAN)}

## Plan Premium

Todo lo de Gratis, y además:

${list(PREMIUM_PLAN)}

## Preguntas frecuentes

${FAQ.map(({ question, answer }) => `### ${question}\n\n${plainText(answer)}`).join("\n\n")}

## Enlaces

- [Descargar en Google Play](${PLAY_STORE_URL})
- [Sitio web](${SITE_URL}/)
- [Política de privacidad](${SITE_URL}/privacidad/)
- Soporte: ${SUPPORT_EMAIL}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
