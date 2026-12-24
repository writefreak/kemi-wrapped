"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { story, type Moment } from "@/data/story";
import { Counter } from "./Counter";
import { Confetti, Words } from "./Kinetic";
import { PhotoMoment } from "./PhotoMoment";
import { item, StoryCard } from "./StoryCard";

const primary = "min-h-14 rounded-full px-8 text-lg font-semibold";

const rings = [
  "size-64 bg-orange/65",
  "size-52 bg-pink/70",
  "size-40 bg-lime/75",
  "size-28 bg-lilac/80",
];

function Burst({ className }: { className: string }) {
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

function BackgroundSquiggles({ idPrefix }: { idPrefix: string }) {
  return (
    <svg
      viewBox="0 0 430 844"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full opacity-35"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M -28 118 C 36 86, 78 164, 146 128 C 204 98, 248 156, 304 126"
        stroke="rgba(216, 180, 254, 0.22)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M 110 318 C 176 286, 224 364, 294 326 C 358 292, 404 352, 464 316"
        stroke="rgba(242, 167, 195, 0.16)"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M -42 544 C 28 508, 92 586, 166 544 C 232 508, 286 574, 358 538"
        stroke="rgba(181, 227, 204, 0.13)"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M 152 718 C 218 688, 272 752, 342 714 C 392 688, 428 730, 462 708"
        stroke="rgba(255, 149, 128, 0.14)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient
          id={`${idPrefix}-squiggle-fade`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor="white" stopOpacity="0.4" />
          <stop offset="55%" stopColor="white" stopOpacity="0.85" />
          <stop offset="100%" stopColor="white" stopOpacity="0.2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const OPENING_GALLERY: Pick<Moment, "id" | "image" | "alt">[] = [
  {
    id: "gallery-1",
    image:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=900&q=80",
    alt: "Warm evening gathering with friends",
  },
  {
    id: "gallery-2",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
    alt: "Friends sharing a laugh outdoors",
  },
  {
    id: "gallery-3",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    alt: "Quiet shoreline at dusk",
  },
  {
    id: "gallery-4",
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=80",
    alt: "Friends laughing together at sunset",
  },
  {
    id: "gallery-5",
    image:
      "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=900&q=80",
    alt: "Warm portrait filled with light",
  },
];

function InfiniteGallery() {
  const loopItems = [...OPENING_GALLERY, ...OPENING_GALLERY];

  return (
    <div
      className="relative -mx-7 my-5 overflow-hidden mask-[linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]"
      aria-label="Photo gallery"
      onClick={(e) => e.stopPropagation()}
    >
      <style>{`
        @keyframes kemi-marquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .kemi-marquee-track {
          display: flex;
          flex-wrap: nowrap;
          width: max-content;
          animation: kemi-marquee 22s linear infinite;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .kemi-marquee-track {
            animation: none;
            transform: translate3d(0, 0, 0);
          }
        }
      `}</style>
      <div className="kemi-marquee-track gap-2 px-3.5">
        {loopItems.map((photo, i) => (
          <div
            key={`${photo.id}-${i}`}
            className="relative h-[222px] w-[9.5rem] shrink-0 overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#160626] shadow-[0_18px_36px_-18px_rgba(12,3,24,0.75)]"
          >
            <Image
              src={photo.image}
              alt={photo.alt}
              fill
              sizes="160px"
              className="object-cover"
              priority={i < 3}
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#160626]/45 via-transparent to-transparent" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Opening({
  onBegin,
  muted = true,
  onToggleMute = () => {},
}: {
  onBegin: () => void;
  muted?: boolean;
  onToggleMute?: () => void;
}) {
  return (
    <StoryCard className="on-dark flex flex-col justify-end overflow-hidden text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[#160626]"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #140424 0%, #2e0f4f 52%, #19072d 100%)",
          }}
        />
        <div
          className="absolute -top-28 left-1/2 h-88 w-136 -translate-x-1/2 rounded-full opacity-75"
          style={{
            background:
              "radial-gradient(ellipse at 50% 35%, rgba(91, 33, 182, 0.55), rgba(46, 15, 79, 0.25) 60%, transparent 78%)",
          }}
        />
        <BackgroundSquiggles idPrefix="opening" />
        <Burst className="top-6 right-4 opacity-85" />
        <div className="absolute inset-0 bg-linear-to-t from-[#120320]/85 via-plum/30 to-transparent" />
        <svg
          className="absolute inset-0 size-full opacity-[0.12] mix-blend-overlay"
          aria-hidden="true"
        >
          <filter id="opening-noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#opening-noise)" />
        </svg>
      </div>

      <div className="relative min-w-0">
        <motion.p
          variants={item}
          className="mt-4 max-w-72 px-[0.02em] text-[20px] leading-relaxed"
        >
          Hello, Welcome to
        </motion.p>
        <h1 className="font-display text-[92px] leading-[0.86] font-extrabold tracking-tighter sm:text-[5.25rem]">
          <Words text={story.title} />
        </h1>

        <InfiniteGallery />

        <motion.button
          variants={item}
          whileTap={{ scale: 0.96 }}
          type="button"
          onClick={onBegin}
          className={`${primary} w-full bg-white text-violet`}
        >
          Tap to begin
        </motion.button>
      </div>
    </StoryCard>
  );
}

export function TimeTogether() {
  return (
    <StoryCard className="justify-center">
      <h2 className="font-display text-4xl leading-none font-bold">
        <Words text="This year, we spent about" />
      </h2>
      <div className="-mx-7 my-6 -rotate-6 bg-plum py-3 text-center text-purple-300">
        <Counter
          to={story.hours.total}
          className="font-display text-[10rem] leading-none font-extrabold tracking-tighter"
        />
      </div>
      <p className="text-right font-display text-5xl leading-none font-extrabold">
        <Words text="hours together." delay={1.2} />
      </p>
      <motion.p
        variants={item}
        transition={{ delay: 1.8 }}
        className="mt-10 text-[20px] leading-relaxed font-medium"
      >
        {story.hours.sentence}
      </motion.p>
    </StoryCard>
  );
}

export function ShowedUp() {
  return (
    <StoryCard className="on-dark justify-center overflow-hidden text-center text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[#160626]"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #140424 0%, #2e0f4f 52%, #19072d 100%)",
          }}
        />
        <div
          className="absolute -top-28 left-1/2 h-88 w-136 -translate-x-1/2 rounded-full opacity-75"
          style={{
            background:
              "radial-gradient(ellipse at 50% 35%, rgba(91, 33, 182, 0.55), rgba(46, 15, 79, 0.25) 60%, transparent 78%)",
          }}
        />
        <BackgroundSquiggles idPrefix="showed-up" />
        <div className="absolute inset-0 bg-linear-to-t from-[#120320]/85 via-plum/30 to-transparent" />
        <svg
          className="absolute inset-0 size-full opacity-[0.12] mix-blend-overlay"
          aria-hidden="true"
        >
          <filter id="showed-up-noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#showed-up-noise)" />
        </svg>
      </div>

      <motion.div
        className="relative"
        initial={{ scale: 0.3, rotate: -12 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", bounce: 0, duration: 1.8, delay: 0.3 }}
      >
        <Counter
          to={story.showedUp.total}
          className="font-display text-[11.5rem] leading-none font-extrabold tracking-tighter text-white"
        />
      </motion.div>
      <h2 className="relative mt-4 font-display text-4xl leading-tight font-bold">
        <Words text={story.showedUp.label} delay={1.4} />
      </h2>
      <motion.p
        variants={item}
        transition={{ delay: 2.4 }}
        className="relative mx-auto mt-10 max-w-72 text-sm leading-relaxed"
      >
        {story.showedUp.sentence}
      </motion.p>
    </StoryCard>
  );
}

const rankColours = [
  "bg-violet text-white",
  "bg-plum text-white",
  "bg-pink",
  "bg-orange",
  "bg-white",
];

export function Traits() {
  return (
    <StoryCard className="overflow-y-auto">
      <h2 className="mb-5 font-display text-4xl leading-none font-extrabold">
        <Words text="Your top five, according to me" />
      </h2>
      <ol className="space-y-2">
        {story.traits.map((trait, i) => (
          <motion.li
            key={trait.name}
            initial={{ x: i % 2 ? "110%" : "-110%" }}
            animate={{ x: 0 }}
            transition={{
              type: "spring",
              bounce: 0,
              duration: 0.9,
              delay: 0.8 + (story.traits.length - 1 - i) * 0.4,
            }}
            className={`flex items-center gap-4 rounded-2xl px-4 ${i === 0 ? "py-5" : "py-2.5"} ${rankColours[i % rankColours.length]}`}
          >
            <span className="font-display text-5xl font-extrabold">
              {i + 1}
            </span>
            <div>
              <h3
                className={`font-display leading-none font-bold ${i === 0 ? "text-4xl" : "text-2xl"}`}
              >
                {trait.name}
              </h3>
              <p className="mt-1 text-sm leading-snug">{trait.reason}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </StoryCard>
  );
}

export function Moments() {
  const scroller = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Moment | null>(null);

  return (
    <div className="h-full">
      <div
        ref={scroller}
        className="h-full overflow-y-auto px-6 pt-[calc(env(safe-area-inset-top)+4.5rem)] pb-32"
      >
        <h2 className="mb-6 font-display text-5xl leading-none font-extrabold">
          <Words text="Moments I am keeping" />
        </h2>
        <div className="space-y-24">
          {story.moments.map((moment, i) => (
            <PhotoMoment
              key={moment.id}
              moment={moment}
              container={scroller}
              index={i}
              total={story.moments.length}
              onOpen={() => setOpen(moment)}
            />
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
            className="on-dark absolute inset-0 z-10 flex flex-col justify-center bg-plum p-4 text-white"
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
              className={`${primary} mt-6 bg-white text-plum`}
            >
              Close photo
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const noteColours = [
  "bg-white -rotate-2",
  "bg-lime rotate-2",
  "bg-pink -rotate-1",
  "bg-orange rotate-1",
];

export function ThankYou({
  revealed,
  onReveal,
}: {
  revealed: number;
  onReveal: () => void;
}) {
  const more = revealed < story.thanks.length;
  return (
    <StoryCard className="overflow-y-auto">
      <h2 className="font-display text-6xl leading-[0.9] font-extrabold tracking-tight">
        <Words text="Thank you for staying" />
      </h2>
      <ul aria-live="polite" className="mt-8 space-y-2">
        {story.thanks.slice(0, revealed).map((line, i) => (
          <motion.li
            key={line}
            initial={{ scale: 1.6, y: -60, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            transition={{ type: "spring", bounce: 0, duration: 0.6 }}
          >
            <p
              className={`rounded-xl px-5 py-3 leading-snug font-semibold shadow-lg shadow-plum/15 ${noteColours[i % noteColours.length]}`}
            >
              {line}
            </p>
          </motion.li>
        ))}
      </ul>
      {more && (
        <button
          type="button"
          onClick={onReveal}
          className={`${primary} mt-auto shrink-0 bg-plum text-white`}
        >
          {revealed === 0 ? "Tap to read why" : "Tap for one more"}
        </button>
      )}
    </StoryCard>
  );
}

export function Closing({ onReplay }: { onReplay: () => void }) {
  const date = new Date(`${story.birthday}T12:00:00`).toLocaleDateString(
    "en-GB",
    { day: "numeric", month: "long" },
  );
  return (
    <StoryCard className="on-dark justify-center">
      <Confetti />
      <motion.div
        initial={{ rotateY: -110, scale: 0.6 }}
        animate={{ rotateY: 0, scale: 1 }}
        transition={{ type: "spring", bounce: 0, duration: 1.4, delay: 0.3 }}
        className="rounded-t-[10rem] rounded-b-3xl bg-cream px-6 pt-20 pb-8 text-center shadow-2xl shadow-plum/40"
      >
        <h2 className="font-display text-6xl leading-[0.9] font-extrabold text-violet">
          <Words text={`Happy birthday, ${story.name}`} delay={0.9} />
        </h2>
        <p className="mt-6 text-lg leading-relaxed">{story.closing}</p>
        <p className="mt-6 font-display text-lg font-bold">
          {story.fullName}
          <br />
          <time dateTime={story.birthday}>{date}</time>
        </p>
      </motion.div>
      <motion.button
        variants={item}
        whileTap={{ scale: 0.96 }}
        type="button"
        onClick={onReplay}
        className={`${primary} mt-8 bg-lime text-plum`}
      >
        Replay your year
      </motion.button>
    </StoryCard>
  );
}
