/**
 * JsonLd: one block of structured data for search engines, rendered into the
 * static HTML. `<` is escaped so no string can close the script element.
 *
 *   <JsonLd data={FAQ_PAGE} />
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
