import { Section, SectionHeader } from "@/components/ui/Section";

/** FAQ (S6 item 8). Stub owned by T4: keep the id and heading. */
export default function Faq() {
  return (
    <Section id="preguntas" labelledBy="preguntas-titulo">
      <SectionHeader titleId="preguntas-titulo" title="Preguntas frecuentes" />
    </Section>
  );
}
