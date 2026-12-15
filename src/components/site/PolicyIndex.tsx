"use client";

import { StarFour } from "@phosphor-icons/react/dist/ssr";
import { cx } from "@/components/ui/cx";
import useScrollspy from "./useScrollspy";

export type PolicyIndexEntry = { id: string; heading: string };

/**
 * PolicyIndex: the list of sections that stays beside the privacy policy from
 * `md`, with a small star after the one being read. It receives only ids and
 * headings, so the policy text never enters the client bundle. Below `md` the
 * page shows the same links in a closed Disclosure instead.
 *
 *   <PolicyIndex entries={[{ id: "alcance", heading: "…" }]} />
 */
export default function PolicyIndex({
  entries,
  className,
}: {
  entries: readonly PolicyIndexEntry[];
  className?: string;
}) {
  const reading = useScrollspy("#politica section[id]");

  return (
    <nav aria-label="Secciones de la política" className={className}>
      <ul>
        {entries.map(({ id, heading }) => {
          const current = reading === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={current ? "location" : undefined}
                className={cx(
                  "block rounded-lg py-2 text-sm text-pretty transition-colors duration-300 ease-fluid lg:py-1",
                  current ? "text-fg" : "text-fg-secondary hover:text-fg",
                )}
              >
                {heading}
                <StarFour
                  aria-hidden="true"
                  weight="fill"
                  className={cx(
                    "ml-2 inline size-3 -translate-y-px text-accent transition-[opacity,scale] duration-700 ease-fluid",
                    current ? "scale-100 opacity-100" : "scale-50 opacity-0",
                  )}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
