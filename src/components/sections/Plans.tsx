import { Section, SectionHeader } from "@/components/ui/Section";

/** Plans (S6 item 6). Stub owned by T3: keep the id and heading. */
export default function Plans() {
  return (
    <Section id="premium" labelledBy="premium-titulo">
      <SectionHeader titleId="premium-titulo" title="Escribir es gratis. Premium lo hace más tuyo." />
    </Section>
  );
}
