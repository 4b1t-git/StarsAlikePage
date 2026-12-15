import { Fragment } from "react";
import type { RichText as RichTextContent } from "@/lib/richText";
import TextLink from "./TextLink";

/**
 * RichText: renders copy kept as data (src/lib/richText.ts). Links become
 * TextLink and strong leads become <strong> in the primary text color. It adds
 * no wrapper, so put it inside the paragraph or list item it belongs to.
 *
 *   <p><RichText content={item.answer} /></p>
 */
export default function RichText({ content }: { content: RichTextContent }) {
  if (typeof content === "string") return content;

  return content.map((part, index) => {
    if (typeof part === "string") return <Fragment key={index}>{part}</Fragment>;
    if ("href" in part) {
      return (
        <TextLink key={index} href={part.href}>
          {part.text}
        </TextLink>
      );
    }
    return (
      <strong key={index} className="font-medium text-fg">
        {part.text}
      </strong>
    );
  });
}
