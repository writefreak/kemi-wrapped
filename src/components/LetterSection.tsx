"use client";
import { useReducedMotion } from "motion/react";
import { useRef, type MouseEvent } from "react";
import type { Story } from "@/data/story";
import { RevealText } from "./RevealText";

export function LetterSection({
  letter,
  onContinue,
}: {
  letter: Story["letter"];
  onContinue: () => void;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // A tap brings the next paragraph up to a comfortable reading height.
  const readOn = (event: MouseEvent<HTMLDivElement>) => {
    const box = scroller.current;
    if (!box || (event.target as HTMLElement).closest("button")) return;
    const line = box.getBoundingClientRect().top + box.clientHeight * 0.45;
    const next = [...box.querySelectorAll("p")].find(
      (p) => p.getBoundingClientRect().top > line,
    );
    const top = next
      ? next.getBoundingClientRect().top - line + box.clientHeight * 0.2
      : box.clientHeight / 2;
    box.scrollBy({ top, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div
      ref={scroller}
      data-no-nav
      tabIndex={0}
      aria-label="A letter for you"
      onClick={readOn}
      className="h-full overflow-y-auto bg-cream px-8 pt-[calc(env(safe-area-inset-top)+5rem)] pb-[calc(env(safe-area-inset-bottom)+4rem)]"
    >
      <h2 className="mb-10 font-display text-4xl">{letter.greeting}</h2>
      <div className="space-y-12 text-[1.2rem] leading-[1.85]">
        {letter.paragraphs.map((text) => (
          <RevealText key={text}>{text}</RevealText>
        ))}
        <RevealText className="whitespace-pre-line font-display text-2xl">{`${letter.signOff}\n${letter.from}`}</RevealText>
      </div>
      <button
        type="button"
        onClick={onContinue}
        className="mt-16 min-h-12 rounded-full bg-violet px-7 font-semibold text-white"
      >
        See your birthday gift
      </button>
    </div>
  );
}
