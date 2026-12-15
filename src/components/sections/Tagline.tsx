import { Section } from "@/components/ui/Section";

/**
 * Tagline reveal (S6 item 2, skill B11). Stub owned by T2: T2 replaces the
 * body with the large type statement whose words activate one at a time.
 */
export default function Tagline() {
  return (
    <Section>
      <p className="max-w-hero text-4xl font-semibold tracking-tight text-fg md:text-5xl">
        Lo que no escribes se queda dando vueltas. En una página se ordena y lo
        puedes mirar con calma.
      </p>
    </Section>
  );
}
