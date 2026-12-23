"use client";
import { motion } from "motion/react";

export function ProgressBar({ total, current, dark }: { total: number; current: number; dark: boolean }) {
  return (
    <div
      role="progressbar"
      aria-label="Story progress"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={current + 1}
      className="flex gap-1"
    >
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={`h-1 flex-1 overflow-hidden rounded-full ${dark ? "bg-white/30" : "bg-plum/15"}`}>
          <motion.span
            className={`block h-full origin-left ${dark ? "bg-apricot" : "bg-violet"}`}
            initial={false}
            animate={{ scaleX: i <= current ? 1 : 0 }}
          />
        </span>
      ))}
    </div>
  );
}
