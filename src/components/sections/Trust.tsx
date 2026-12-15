import { Section, SectionHeader } from "@/components/ui/Section";

/** Trust (S6 item 7). Stub owned by T4: keep the id and heading. */
export default function Trust() {
  return (
    <Section id="confianza" labelledBy="confianza-titulo">
      <SectionHeader titleId="confianza-titulo" title="Tus notas son tuyas" />
    </Section>
  );
}
