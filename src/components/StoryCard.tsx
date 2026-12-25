"use client";
import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

export const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

const group: Variants = {
  hidden: {},
  show: { transition: { delayChildren: 0.2, staggerChildren: 0.1 } },
};

export function StoryCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      variants={group}
      initial="hidden"
      animate="show"
      className={`flex h-full flex-col px-7 pt-[clamp(2.5rem,env(safe-area-inset-top)+2.5rem,4rem)] pb-[clamp(1.25rem,env(safe-area-inset-bottom)+1.25rem,2.5rem)] ${className}`}
    >
      {children}
    </motion.section>
  );
}
