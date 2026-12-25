"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import type { Moment } from "@/data/story";

const layers = ["z-50", "z-40", "z-30", "z-20", "z-10"];

interface CardProps {
  card: Moment;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onOpen: () => void;
}

function DeckCard({ card, index, total, progress, onOpen }: CardProps) {
  const reduced = useReducedMotion();
  const last = index === total - 1;
  const steps = Math.max(total - 1, 1);
  const range = last ? [0, 1] : [index / steps, (index + 1) / steps];
  const side = index % 2 ? 1 : -1;

  const x = useTransform(progress, range, [
    "0%",
    last ? "0%" : `${side * 130}%`,
  ]);
  const rotate = useTransform(progress, range, [0, last ? 0 : side * 14]);
  const opacity = useTransform(progress, range, [1, last ? 1 : 0]);
  const visibility = useTransform(opacity, (value) =>
    value === 0 ? "hidden" : "visible",
  );

  return (
    // Motion values must go through style to follow the scroll position
    <motion.figure
      className={`absolute inset-0 overflow-hidden rounded-3xl border border-white/60 shadow-2xl shadow-plum/25 ${layers[index % layers.length]}`}
      style={
        reduced ? { opacity, visibility } : { x, rotate, opacity, visibility }
      }
    >
      <motion.button
        type="button"
        layoutId={`photo-${card.id}`}
        onClick={onOpen}
        aria-label={`View photo: ${card.title}`}
        className="relative block size-full overflow-hidden rounded-3xl bg-lilac"
      >
        <Image
          src={card.image}
          alt={card.alt}
          fill
          sizes="(min-width: 640px) 342px, 90vw"
          className="object-cover"
        />
      </motion.button>
      <figcaption className="pointer-events-none absolute inset-x-3 bottom-3 rounded-2xl border border-white/60 bg-white/65 px-4 py-3 text-plum shadow-lg shadow-plum/20 backdrop-blur-lg backdrop-saturate-150">
        <h3 className="font-display text-2xl leading-tight font-extrabold">
          {card.title}
        </h3>
        <p className="mt-2 leading-relaxed">{card.caption}</p>
      </figcaption>
    </motion.figure>
  );
}

export function PinnedDeck({
  heading,
  cards,
}: {
  heading: ReactNode;
  cards: Moment[];
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Moment | null>(null);
  const { scrollYProgress } = useScroll({ container: scroller });

  return (
    <div className="h-full">
      <div
        ref={scroller}
        className="h-full overflow-y-auto overscroll-contain [container-type:size]"
      >
        <div>
          <div className="sticky top-0 flex h-[100cqh] flex-col overflow-hidden px-6 pt-[calc(env(safe-area-inset-top)+4.5rem)] pb-[calc(env(safe-area-inset-bottom)+2rem)]">
            {heading}
            <div className="relative min-h-0 flex-1">
              {cards.map((card, i) => (
                <DeckCard
                  key={card.id}
                  card={card}
                  index={i}
                  total={cards.length}
                  progress={scrollYProgress}
                  onOpen={() => setOpen(card)}
                />
              ))}
            </div>
          </div>
          {/* One stretch of scroll for each card that leaves */}
          {cards.slice(1).map((card) => (
            <div key={card.id} aria-hidden="true" className="h-[60cqh]" />
          ))}
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            data-no-nav
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
            onKeyDown={(e) => e.key === "Escape" && setOpen(null)}
            className="on-dark absolute inset-0 z-[60] flex flex-col justify-center bg-plum p-4 text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              layoutId={`photo-${open.id}`}
              className="relative aspect-[4/5] overflow-hidden rounded-3xl"
            >
              <Image
                src={open.image}
                alt={open.alt}
                fill
                sizes="(min-width: 640px) 358px, 95vw"
                className="object-cover"
              />
            </motion.div>
            <p className="mt-6 text-lg leading-relaxed">{open.caption}</p>
            <button
              type="button"
              autoFocus
              onClick={() => setOpen(null)}
              className="mt-6 min-h-14 rounded-full bg-white px-8 text-lg font-semibold text-plum"
            >
              Close photo
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
