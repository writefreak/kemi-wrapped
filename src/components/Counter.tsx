"use client";
import { animate, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

export function Counter({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const write = (value: number) => {
      node.textContent = Math.round(value).toLocaleString("en-GB");
    };
    if (reduced) {
      write(to);
      return;
    }
    const controls = animate(0, to, { duration: 1.8, delay: 0.3, ease: "easeOut", onUpdate: write });
    return () => controls.stop();
  }, [to, reduced]);

  return (
    <p className={`tabular-nums ${className ?? ""}`}>
      <span ref={ref} aria-hidden="true">0</span>
      <span className="sr-only">{to}</span>
    </p>
  );
}
