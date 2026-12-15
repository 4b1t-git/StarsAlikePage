import { Section, SectionHeader } from "@/components/ui/Section";
import PlayStoreButton from "@/components/ui/PlayStoreButton";
import ProofLine from "@/components/ui/ProofLine";
import Reveal from "@/components/ui/Reveal";

/** Final call to action (S6 item 9). Stub owned by T4. */
export default function FinalCta() {
  return (
    <Section labelledBy="empieza-titulo">
      <SectionHeader
        titleId="empieza-titulo"
        title="Empieza tu primer cuaderno hoy"
        description="Una línea basta."
        align="center"
      />
      <Reveal delay={160} className="mt-10 flex flex-col items-center gap-6">
        <PlayStoreButton />
        <ProofLine align="center" />
      </Reveal>
    </Section>
  );
}
