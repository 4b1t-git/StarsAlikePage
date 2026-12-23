"use client";

import type { CSSProperties } from "react";
import { EDITOR_ICON } from "@/components/EditorMockup";
import { AppIcon } from "@/components/ui/DeviceFrame";
import { cx } from "@/components/ui/cx";
import { DEMO_TAGS, demoPage } from "@/lib/demoContent";
import { STORY_TEXT, type Story } from "./constellationStory";

/**
 * The page being written in the constellation's story: the editor's sheet (its
 * paper, title, tags, text and the start of its format bar) floating over the
 * sky. The text is written a character at a time, the link button puts the
 * mention in, the cloud confirms the save, and then the sheet folds into the
 * point of the sky where its star will light up (`star`, in canvas dp).
 */

const PAGE = demoPage("walking");
const MENTION = demoPage("temple").title;

const separator = <span className="mx-[6px] h-[18px] w-[0.5px] shrink-0 bg-mockup-ink/18" />;

function ToolbarKey({ children, pressed = false }: { children: React.ReactNode; pressed?: boolean }) {
  return (
    <span
      className={cx(
        "relative flex h-[36px] w-[38px] shrink-0 items-center justify-center text-[15px] font-semibold transition-[color,scale] duration-300 ease-app-decelerate",
        pressed ? "scale-[1.16] text-star" : "text-mockup-ink/85",
      )}
    >
      {children}
      <span
        className={cx(
          "absolute bottom-0 h-[2px] w-[22px] rounded-full bg-star transition-[opacity,scale] duration-300 ease-app-decelerate",
          pressed ? "opacity-100" : "scale-x-0 opacity-0",
        )}
      />
    </span>
  );
}

/** Text written so far, the caret, and the rest held in place unseen, so the lines never move. */
function Written({ text, typed, caret }: { text: string; typed: number; caret: boolean }) {
  const count = Math.max(0, Math.min(text.length, typed));
  return (
    <>
      {text.slice(0, count)}
      {caret ? <span aria-hidden="true" className="story-caret" /> : null}
      <span className="invisible">{text.slice(count)}</span>
    </>
  );
}

export default function StorySheet({
  story,
  box,
  star,
}: {
  story: Story;
  /** The sheet's place on the canvas, in dp. */
  box: { left: number; top: number; width: number; height: number };
  star: readonly [number, number];
}) {
  const { first, before, after } = STORY_TEXT;
  const typedBefore = story.typed - first.length;
  const typedAfter = typedBefore - before.length;
  const writing = story.sheet === "open" && !story.saved;
  // Which run the caret is in.
  const caretIn = story.typed < first.length ? "first" : !story.linked ? "before" : "after";

  const toStar = `translate(${star[0] - (box.left + box.width / 2)}px, ${star[1] - (box.top + box.height / 2)}px) scale(0.05)`;
  const pose: CSSProperties =
    story.sheet === "open"
      ? { opacity: 1, transform: "none", transition: "opacity 500ms var(--ease-fluid), transform 900ms var(--ease-spring)" }
      : story.sheet === "fly"
        ? {
            opacity: 0,
            transform: toStar,
            transition: "opacity 300ms var(--ease-app) 320ms, transform 620ms cubic-bezier(0.5, 0, 0.75, 0.2)",
          }
        : { opacity: 0, transform: "translateY(28px) scale(0.96)", transition: "none" };

  return (
    <div
      aria-hidden="true"
      className="absolute rounded-[18px] bg-cosmos-void p-[6px] leading-[normal] shadow-[0_30px_80px_rgb(0_0_0/0.6)] will-change-transform"
      style={{ ...box, ...pose }}
    >
      <div className="paper-grain relative h-full overflow-hidden rounded-[12px] px-[24px] pt-[44px] text-paper-ink">
        <AppIcon d={EDITOR_ICON.back} size={20} className="absolute top-[12px] left-[12px]" />
        <span className="absolute top-[13px] right-[53px] text-paper-ink-soft/55">
          <AppIcon
            key={story.saved ? "done" : "plain"}
            d={story.saved ? EDITOR_ICON.cloudDone : EDITOR_ICON.cloud}
            size={18}
            className={cx(story.saved && "sync-pop text-star")}
          />
        </span>
        <span className="absolute top-[2px] right-[2px] flex size-[40px] items-center justify-center text-[20px] leading-none text-star">
          ✦
        </span>

        <p className="text-center font-serif text-[26px] leading-[30px] font-light italic">{PAGE.title}</p>

        <div className="mt-[16px] flex flex-wrap gap-[6px]">
          {PAGE.tags.map((tag) => (
            <span
              key={tag}
              className="flex items-center rounded-full border-[0.5px] border-paper-ink-soft/25 px-[10px] py-[4px] text-[12px]"
            >
              <span className="mr-[6px] size-[6px] rounded-full" style={{ backgroundColor: DEMO_TAGS[tag] }} />
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-[12px] mb-[18px] h-[0.5px] bg-paper-rule" />

        <div className="font-serif text-[16px] leading-[28px] [&>*+*]:mt-[6px]">
          <p>
            <Written text={first} typed={story.typed} caret={writing && caretIn === "first"} />
          </p>
          <p>
            <Written text={before} typed={typedBefore} caret={writing && caretIn === "before"} />
            <span
              className={cx(
                "text-star underline decoration-1 underline-offset-[3px] transition-opacity duration-500 ease-fluid",
                story.linked ? "opacity-100" : "opacity-0",
              )}
            >
              {MENTION}
            </span>
            <Written text={after} typed={typedAfter} caret={writing && caretIn === "after"} />
          </p>
        </div>
      </div>

      {/* The start of the format bar: dictate, link, blocks, then the styles. */}
      <div className="absolute inset-x-[22px] bottom-[20px] flex items-center overflow-hidden rounded-full border-[0.5px] border-mockup-ink/15 bg-cosmos-dust px-[10px] py-[6px]">
        <ToolbarKey>
          <AppIcon d={EDITOR_ICON.mic} size={18} />
        </ToolbarKey>
        <ToolbarKey pressed={story.pressing}>
          <AppIcon d={EDITOR_ICON.link} size={18} />
        </ToolbarKey>
        <ToolbarKey>
          <span className="font-medium">/</span>
        </ToolbarKey>
        {separator}
        <ToolbarKey>
          <span className="font-bold">B</span>
        </ToolbarKey>
        <ToolbarKey>
          <span className="italic">I</span>
        </ToolbarKey>
        <ToolbarKey>
          <span className="underline">U</span>
        </ToolbarKey>
        <ToolbarKey>
          <span className="line-through">S</span>
        </ToolbarKey>
      </div>
    </div>
  );
}
