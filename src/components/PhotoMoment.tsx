"use client";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import type { RefObject } from "react";
import type { Moment } from "@/data/story";

interface Props {
  moment: Moment;
  container: RefObject<HTMLElement | null>;
  index: number;
  total: number;
  onOpen: () => void;
}

export function PhotoMoment({
  moment,
  container,
  index,
  total,
  onOpen,
}: Props) {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ container });
  const last = index === total - 1;
  const range = last
    ? [0, 1]
    : [index / (total - 1), (index + 1) / (total - 1)];
  const scale = useTransform(scrollYProgress, range, [1, last ? 1 : 0.88]);
  const rotate = useTransform(scrollYProgress, range, [
    0,
    last ? 0 : index % 2 ? 7 : -7,
  ]);
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    // Motion values must go through style to bind scroll position to transforms
    <motion.figure
      className="sticky top-24 rounded-3xl bg-white p-3 shadow-2xl shadow-plum/25"
      style={reduced ? undefined : { scale, rotate }}
    >
      <motion.button
        type="button"
        layoutId={`photo-${moment.id}`}
        onClick={onOpen}
        aria-label={`View photo: ${moment.title}`}
        className="relative block aspect-square w-full overflow-hidden rounded-2xl bg-lilac"
      >
        <motion.span
          className="absolute inset-0 block"
          initial={{ opacity: 0, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <motion.span
            className="absolute -inset-y-[7%] inset-x-0 block"
            style={reduced ? undefined : { y }}
          >
            <Image
              src={moment.image}
              alt={moment.alt}
              fill
              sizes="(min-width: 640px) 320px, 85vw"
              className="object-cover"
            />
          </motion.span>
        </motion.span>
      </motion.button>
      <figcaption className="px-2 pt-4 pb-2">
        <h3 className="font-display text-2xl leading-tight font-extrabold">
          {moment.title}
        </h3>
        <p className="mt-2 leading-relaxed">{moment.caption}</p>
      </figcaption>
    </motion.figure>
  );
}
