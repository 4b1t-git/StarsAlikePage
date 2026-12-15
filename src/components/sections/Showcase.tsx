import { Section, SectionHeader } from "@/components/ui/Section";

/** Personalization showcase (S6 item 5, S8). Stub owned by T3. */
export default function Showcase() {
  return (
    <Section id="personalizacion" labelledBy="personalizacion-titulo">
      <SectionHeader
        titleId="personalizacion-titulo"
        title="Hazlo tuyo"
        description="Dos temas, siete colores de acento, cinco tipografías y seis texturas de papel. Cambia los que quieras y mira cómo queda."
      />
    </Section>
  );
}
