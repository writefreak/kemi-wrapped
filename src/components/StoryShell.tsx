"use client";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from "motion/react";
import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { ProgressBar } from "./ProgressBar";

interface Props {
  index: number;
  total: number;
  dark: boolean;
  background: string;
  tapToNavigate: boolean;
  onNext: () => void;
  onBack: () => void;
  controls: ReactNode;
  children: ReactNode;
}

const ease = [0.22, 1, 0.36, 1] as const;
const slats = [0, 1, 2, 3, 4];
const edge =
  "absolute top-1/2 hidden size-12 -translate-y-1/2 rounded-full bg-white/70 text-2xl text-plum shadow-sm hover:bg-white sm:block";

export function StoryShell({
  index,
  total,
  dark,
  background,
  tapToNavigate,
  onNext,
  onBack,
  controls,
  children,
}: Props) {
  const swiped = useRef(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (index === 0) return;
      if (event.key === "ArrowRight") onNext();
      if (event.key === "ArrowLeft") onBack();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onNext, onBack]);

  const onClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (
      swiped.current ||
      index === 0 ||
      !tapToNavigate ||
      target.closest("button, a, [data-no-nav]")
    ) {
      return;
    }
    const { left, width } = event.currentTarget.getBoundingClientRect();
    if (event.clientX - left < width * 0.35) onBack();
    else onNext();
  };

  const onPanEnd = (_: PointerEvent, { offset }: PanInfo) => {
    if (
      index === 0 ||
      Math.abs(offset.x) < 60 ||
      Math.abs(offset.x) < Math.abs(offset.y)
    ) {
      return;
    }
    swiped.current = true;
    if (offset.x < 0) onNext();
    else onBack();
  };

  return (
    <main className="relative flex h-dvh items-center justify-center">
      <motion.div
        onClick={onClick}
        onPanEnd={onPanEnd}
        onPointerDown={() => (swiped.current = false)}
        className="relative h-full w-full touch-pan-y select-none overflow-hidden bg-cream sm:h-[min(52.75rem,94dvh)] sm:w-[24.375rem] sm:rounded-[2.5rem] sm:shadow-2xl sm:shadow-plum/20"
      >
        <AnimatePresence>
          <motion.div
            key={index}
            className="absolute inset-0 overflow-hidden"
            initial={{ opacity: reduced ? 0 : 1, scale: reduced ? 1 : 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{
              scale: 0.86,
              rotate: -4,
              opacity: reduced ? 0 : 1,
              pointerEvents: "none",
              transition: { duration: 0.75, ease },
            }}
          >
            <div aria-hidden="true" className="absolute inset-0 flex">
              {slats.map((slat) => (
                <motion.span
                  key={slat}
                  className={`-mr-px flex-1 ${background} ${slat % 2 ? "origin-top" : "origin-bottom"}`}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.5, delay: slat * 0.05, ease }}
                />
              ))}
            </div>
            <div className="relative h-full">{children}</div>
          </motion.div>
        </AnimatePresence>

        {index > 0 && (
          <div
            className={`pointer-events-none absolute inset-x-0 top-0 px-4 pt-[calc(env(safe-area-inset-top)+0.75rem)] ${dark ? "on-dark" : ""}`}
          >
            <ProgressBar total={total - 1} current={index - 1} dark={dark} />
            <button
              type="button"
              onClick={onBack}
              className="pointer-events-auto sr-only focus:not-sr-only"
            >
              Previous story
            </button>
            {index < total - 1 && (
              <button
                type="button"
                onClick={onNext}
                className="pointer-events-auto sr-only focus:not-sr-only focus:ml-4"
              >
                Next story
              </button>
            )}
          </div>
        )}
        <div className="absolute top-[calc(env(safe-area-inset-top)+1.5rem)] right-4">
          {controls}
        </div>
      </motion.div>

      {index > 0 && (
        <>
          <button
            type="button"
            aria-label="Previous story"
            onClick={onBack}
            className={`${edge} left-[calc(50%-16.5rem)]`}
          >
            ‹
          </button>
          {index < total - 1 && (
            <button
              type="button"
              aria-label="Next story"
              onClick={onNext}
              className={`${edge} right-[calc(50%-16.5rem)]`}
            >
              ›
            </button>
          )}
        </>
      )}
    </main>
  );
}
