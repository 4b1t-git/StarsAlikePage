import { Section, SectionHeader } from "@/components/ui/Section";

/** How it works (S6 item 4). Stub owned by T2: keep the id and heading. */
export default function HowItWorks() {
  return (
    <Section id="como-funciona" labelledBy="como-funciona-titulo">
      <SectionHeader titleId="como-funciona-titulo" title="Tres pasos y ya estás escribiendo" />
    </Section>
  );
}
