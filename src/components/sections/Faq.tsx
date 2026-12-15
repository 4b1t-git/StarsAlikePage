import { FAQ } from "@/lib/faq";
import BookConstellation from "@/components/ui/BookConstellation";
import Disclosure from "@/components/ui/Disclosure";
import Reveal from "@/components/ui/Reveal";
import RichText from "@/components/ui/RichText";
import { Section, SectionHeader } from "@/components/ui/Section";

/**
 * FAQ (S6 item 8). Heading and list side by side: from `lg` the heading stays
 * in view while the questions scroll past. Beside it, a small constellation
 * shaped like the brand's open book lights one star per open question, so
 * reading the answers draws the mark. It is decorative and CSS only (`:has()`
 * in globals.css); the list is complete without it.
 *
 * The first question, the one that decides the download, starts open.
 */
export default function Faq() {
  return (
    <Section id="preguntas" labelledBy="preguntas-titulo">
      <div className="lg:grid lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <SectionHeader
              titleId="preguntas-titulo"
              eyebrow="Antes de empezar"
              title="Preguntas frecuentes"
            />
            <Reveal delay={240} className="mt-16 hidden max-w-72 lg:block">
              <BookConstellation className="w-full" />
            </Reveal>
          </div>
        </div>

        <ul className="faq-list mt-10 divide-y divide-line lg:col-span-7 lg:col-start-6 lg:-mt-6">
          {FAQ.map((item, index) => (
            <Reveal as="li" key={item.question} delay={Math.min(index, 4) * 80}>
              <Disclosure
                open={index === 0}
                summary={
                  <h3 className="text-lg font-medium text-fg md:text-xl">{item.question}</h3>
                }
              >
                <p className="max-w-prose pr-4 text-base text-fg-secondary">
                  <RichText content={item.answer} />
                </p>
              </Disclosure>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
