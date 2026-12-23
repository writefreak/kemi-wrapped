"use client";
import { motion } from "motion/react";

export function RevealText({ children, className }: { children: string; className?: string }) {
  return (
    <motion.p
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
    >
      {children}
    </motion.p>
  );
}
