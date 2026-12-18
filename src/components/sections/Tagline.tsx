import { Section } from "@/components/ui/Section";
import ScrollWords from "@/components/ui/ScrollWords";

/**
 * Tagline reveal (S6 item 2, skill B11): the page's large type moment. Its
 * words light one at a time in reading order as the sentence scrolls through
 * the viewport. Line breaks follow the thought: subject, then what happens to
 * it; the page, then what it lets you do. On phones, where each sentence wraps
 * freely, a non-breaking space keeps "se ordena" together.
 */
const SENTENCES = [
  ["Lo que no escribes", "se queda dando vueltas."],
  ["En una página se ordena", "y lo puedes mirar con calma."],
] as const;

export default function Tagline() {
  return (
    <Section>
      <div className="py-8 md:py-16">
        <ScrollWords
          sentences={SENTENCES}
          className="max-w-4xl text-4xl font-medium tracking-tight text-fg md:text-5xl lg:text-6xl"
        />
      </div>
    </Section>
  );
}
