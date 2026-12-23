"use client";
import { motion } from "motion/react";

const spring = { type: "spring", bounce: 0, duration: 0.9 } as const;

export function Words({
  text,
  className = "",
  delay = 0.35,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  return (
    <span className={`block ${className}`}>
      <span className="sr-only">{text}</span>
      {text.split(" ").map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden="true"
          className="mr-[0.22em] -my-[0.08em] inline-block overflow-hidden px-[0.02em] align-bottom"
        >
          <motion.span
            className="inline-block origin-bottom-left"
            initial={{ y: "115%", rotate: 8 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ ...spring, delay: delay + i * 0.11 }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

const rings = [
  "size-[22rem] border border-violet/10 bg-violet/5",
  "size-[18.5rem] border border-violet/15 bg-violet/5",
  "size-[15rem] border border-violet/20 bg-violet/5",
  "size-[11.5rem] border border-violet/25 bg-violet/10",
  "size-[8rem] border border-violet/30 bg-violet/15",
];

export function Burst({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute flex size-0 items-center justify-center ${className}`}
    >
      {rings.map((ring, i) => (
        <motion.span
          key={ring}
          className={`absolute shrink-0 rounded-[30%] ${ring}`}
          initial={{ scale: 0, rotate: -120 }}
          animate={{ scale: 1, rotate: i * 14 }}
          transition={{
            type: "spring",
            bounce: 0,
            duration: 1.6,
            delay: 0.2 + i * 0.1,
          }}
        />
      ))}
    </div>
  );
}

const colours = ["bg-lime", "bg-pink", "bg-orange", "bg-white"];

export function Confetti() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-1/3 left-1/2"
    >
      {Array.from({ length: 36 }, (_, i) => {
        const angle = (i / 36) * Math.PI * 2;
        const reach = 120 + (i % 4) * 55;
        return (
          <motion.span
            key={i}
            className={`absolute h-4 w-2 rounded-sm ${colours[i % colours.length]}`}
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={{
              x: Math.cos(angle) * reach,
              y: [
                0,
                Math.sin(angle) * reach - 80,
                Math.sin(angle) * reach + 260,
              ],
              rotate: i * 47,
              opacity: [0, 1, 0],
            }}
            transition={{ duration: 2.4, delay: 0.7, ease: "easeOut" }}
          />
        );
      })}
    </div>
  );
}
