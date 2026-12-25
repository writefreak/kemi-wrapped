"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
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

const OPENING_GALLERY: Pick<Moment, "id" | "image" | "alt">[] = [
  { id: "gallery-1", image: "/kemi (1).jpeg", alt: "Photo of Kemi" },
  { id: "gallery-2", image: "/kemi (2).jpeg", alt: "Photo of Kemi" },
  { id: "gallery-3", image: "/kemi (3).jpeg", alt: "Photo of Kemi" },
  { id: "gallery-4", image: "/kemi (4).jpeg", alt: "Photo of Kemi" },
  { id: "gallery-5", image: "/kemi (5).jpeg", alt: "Photo of Kemi" },
];

const CLOSING_SLIDES = [
  { image: "/kemi (12).jpeg", alt: "Photo of Kemi 12" },
  { image: "/kemi (11).jpeg", alt: "Photo of Kemi 11" },
  { image: "/kemi (10).jpeg", alt: "Photo of Kemi 10" },
  { image: "/kemi (9).jpeg", alt: "Photo of Kemi 9" },
  { image: "/kemi (8).jpeg", alt: "Photo of Kemi 8" },
];

const SPOTIFY_PLAYLIST = {
  title: "Constellations",
  subtitle: "Curated on Spotify",
  cover: "/play.jpg",
  alt: "Spotify playlist cover for Kemi",
  url: "https://open.spotify.com/playlist/3iojAXmPFfGjryHQjcQX0Y?si=5458719201a84e64",
};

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
        <motion.div
          initial={{ scale: 0.55, opacity: 0.25 }}
          animate={{ scale: 1, opacity: 0.75 }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="absolute -top-28 left-1/2 h-88 w-136 -translate-x-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at 50% 35%, rgba(91, 33, 182, 0.55), rgba(46, 15, 79, 0.25) 60%, transparent 78%)",
          }}
        />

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

      <motion.div
        initial={{ y: 48, scale: 0.94, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        transition={{ type: "spring", bounce: 0.18, duration: 0.9 }}
        className="relative min-w-0"
      >
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 max-w-72 px-[0.02em] text-[20px] leading-relaxed"
        >
          Hello, Welcome to
        </motion.p>
        <motion.div
          initial={{ y: 34, scale: 0.9, opacity: 0 }}
          animate={{ y: 0, scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            bounce: 0.2,
            duration: 0.95,
            delay: 0.2,
          }}
        >
          <h1 className="font-display text-[92px] leading-[0.86] font-extrabold tracking-tighter sm:text-[5.25rem]">
            <Words text={story.title} />
          </h1>
        </motion.div>

        <motion.div
          initial={{ y: 38, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
        >
          <InfiniteGallery />
        </motion.div>

        <motion.button
          initial={{ y: 26, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
          whileTap={{ scale: 0.96 }}
          type="button"
          onClick={onBegin}
          className={`${primary} w-full bg-white text-violet`}
        >
          Tap to begin
        </motion.button>
      </motion.div>
    </StoryCard>
  );
}

function AutoBirthdayCardSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % CLOSING_SLIDES.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  const slides = [...CLOSING_SLIDES, CLOSING_SLIDES[0]];

  return (
    <div
      className="relative my-4 aspect-[4/5] max-h-[42dvh] w-full overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#160626] shadow-[0_22px_50px_rgba(0,0,0,0.5)]"
      onClick={(e) => e.stopPropagation()}
    >
      <motion.div
        className="flex h-full w-full"
        animate={{ x: `-${index * 100}%` }}
        transition={
          index === 0
            ? { duration: 0 }
            : { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
        }
      >
        {slides.map((slide, i) => (
          <div
            key={`${slide.image}-${i}`}
            className="relative h-full w-full shrink-0"
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              sizes="(min-width: 640px) 380px, 90vw"
              className="object-cover"
              priority={i < 2}
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#120320]/70 via-transparent to-transparent" />
          </div>
        ))}
      </motion.div>

      <div className="pointer-events-none absolute right-0 bottom-3 left-0 z-10 flex justify-center gap-1.5">
        {CLOSING_SLIDES.map((slide, i) => (
          <span
            key={slide.image}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index % CLOSING_SLIDES.length
                ? "w-5 bg-white"
                : "w-1.5 bg-white/35"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function BirthdayGreeting({ onOpenGift }: { onOpenGift: () => void }) {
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
          className="absolute -top-28 left-1/2 h-88 w-136 -translate-x-1/2 rounded-full opacity-85"
          style={{
            background:
              "radial-gradient(ellipse at 50% 35%, rgba(91, 33, 182, 0.55), rgba(46, 15, 79, 0.25) 60%, transparent 78%)",
          }}
        />
        <Burst className="top-6 right-4 opacity-85" />
        <div className="absolute inset-0 bg-linear-to-t from-[#120320]/85 via-plum/30 to-transparent" />
        <svg
          className="absolute inset-0 size-full opacity-[0.12] mix-blend-overlay"
          aria-hidden="true"
        >
          <filter id="birthday-greeting-noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect
            width="100%"
            height="100%"
            filter="url(#birthday-greeting-noise)"
          />
        </svg>
      </div>

      <div className="relative z-10 flex min-w-0 flex-col">
        <p className="mt-2 max-w-72 px-[0.02em] text-[19px] leading-relaxed">
          {story.closing}
        </p>
        {/* <h1 className="mt-1 font-display text-6xl leading-[0.9] font-extrabold tracking-tight sm:text-6xl">
          <Words text={`Happy birthday, Babe`} />
        </h1> */}

        <h1 className="mt-1 font-display text-[clamp(2.75rem,12vw,3.75rem)] leading-[0.9] font-extrabold tracking-tight">
          <Words text={`Happy birthday, Babe`} />
        </h1>
        <p className="mt-2.5 max-w-72 text-sm leading-relaxed text-white/80">
          Today marks a new beginning for you and while we celebrate that, click
          anywhere to see your past year in a prismatic retrospect.
        </p>
        <AutoBirthdayCardSlider />
        {/* <button
          data-no-nav
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenGift();
          }}
          className={`${primary} mt-1 w-full bg-white text-violet transition active:scale-[0.97]`}
        >
          Open birthday gift
        </button> */}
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
      <div className="-mx-7 my-4 -rotate-6 bg-plum py-2.5 text-center text-purple-300">
        <Counter
          to={story.hours.total}
          className="font-display text-[clamp(7.5rem,34vw,10rem)] leading-none font-extrabold tracking-tighter"
        />
      </div>
      <p className="text-right font-display text-[clamp(2.5rem,11vw,3rem)] leading-none font-extrabold">
        <Words text="special moments together." delay={1.2} />
      </p>
      <motion.p
        variants={item}
        transition={{ delay: 1.8 }}
        className="mt-6 text-sm leading-relaxed font-medium"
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
          className="font-display text-[clamp(5.75rem,29vw,11.5rem)] leading-none font-extrabold tracking-tighter text-white"
        />
      </motion.div>
      <h2 className="relative mt-3 font-display text-[clamp(1.85rem,8vw,2.25rem)] leading-tight font-bold">
        <Words text={story.showedUp.label} delay={1.4} />
      </h2>
      <motion.p
        variants={item}
        transition={{ delay: 2.4 }}
        className="relative mx-auto mt-6 max-w-72 text-sm leading-relaxed"
      >
        {story.showedUp.sentence}
      </motion.p>
    </StoryCard>
  );
}

const TRAIT_PHOTOS = [
  { image: "/kemi (6).jpeg", alt: "Photo of Kemi" },
  { image: "/kemi (7).jpeg", alt: "Photo of Kemi" },
  { image: "/kemi (8).jpeg", alt: "Photo of Kemi" },
  { image: "/kemi (9).jpeg", alt: "Photo of Kemi" },
  { image: "/kemi (10).jpeg", alt: "Photo of Kemi" },
];

export function Traits() {
  const scroller = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Moment | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    const prev = {
      htmlOverflow: html.style.overflow,
      htmlOverscroll: html.style.overscrollBehavior,
      bodyOverflow: body.style.overflow,
      bodyOverscroll: body.style.overscrollBehavior,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyWidth: body.style.width,
    };

    const scrollY = window.scrollY;

    html.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";
    body.style.overflow = "hidden";
    body.style.overscrollBehavior = "none";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";

    return () => {
      html.style.overflow = prev.htmlOverflow;
      html.style.overscrollBehavior = prev.htmlOverscroll;
      body.style.overflow = prev.bodyOverflow;
      body.style.overscrollBehavior = prev.bodyOverscroll;
      body.style.position = prev.bodyPosition;
      body.style.top = prev.bodyTop;
      body.style.width = prev.bodyWidth;
      window.scrollTo(0, scrollY);
    };
  }, []);

  const cards: Moment[] = story.traits.map((trait, i) => ({
    ...TRAIT_PHOTOS[i % TRAIT_PHOTOS.length],
    id: `trait-${i}`,
    title: ` ${trait.name}`,
    caption: trait.reason,
  }));

  return (
    <div className="relative h-full overflow-hidden">
      <div
        ref={scroller}
        className="h-full overflow-y-auto overscroll-contain px-6 pt-[calc(env(safe-area-inset-top)+4.5rem)] pb-[calc(env(safe-area-inset-bottom)+2rem)]"
      >
        <h2 className="mb-5 font-display text-4xl leading-none font-extrabold">
          <Words text="Scroll to see your top five, according to me" />
        </h2>
        <div className="space-y-24">
          {cards.map((card, i) => (
            <PhotoMoment
              key={card.id}
              moment={card}
              container={scroller}
              index={i}
              total={cards.length}
              onOpen={() => setOpen(card)}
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
      <h2 className="font-display text-[clamp(2.75rem,13vw,3.75rem)] leading-[0.9] font-extrabold tracking-tight">
        <Words text="Thank you for staying" />
      </h2>
      <ul aria-live="polite" className="mt-5 space-y-2">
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

function CountdownTunnel({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(10);
  const canSkipRef = useRef(false);
  const doneRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    onCompleteRef.current();
  };

  useEffect(() => {
    const skipTimer = window.setTimeout(() => {
      canSkipRef.current = true;
    }, 900);

    const interval = window.setInterval(() => {
      setCount((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          window.setTimeout(finish, 450);
          return 1;
        }
        return prev - 1;
      });
    }, 850);

    return () => {
      window.clearTimeout(skipTimer);
      window.clearInterval(interval);
    };
  }, []);

  const handleClick = () => {
    if (!canSkipRef.current) return;
    finish();
  };

  return (
    <motion.div
      data-no-nav
      role="dialog"
      aria-modal="true"
      aria-label="Birthday countdown tunnel"
      onClick={handleClick}
      initial={{ scale: 1, opacity: 1 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{
        scale: 2.8,
        rotate: -4,
        opacity: 0,
        transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center overflow-hidden bg-[#140424] text-white select-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.34) 0%, rgba(46, 15, 79, 0.88) 58%, #0e021b 100%)",
        }}
      />

      <motion.div
        key={count}
        initial={{ scale: 0.55, y: 18, rotate: 3 }}
        animate={{ scale: 1.08, y: 0, rotate: 0 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className="relative font-display text-[clamp(5.5rem,28vw,11rem)] leading-none font-extrabold tracking-tighter text-white"
      >
        {count}
      </motion.div>
    </motion.div>
  );
}

const CONFETTI_PIECES = Array.from({ length: 48 }, (_, i) => {
  const palette = [
    "#fef08a",
    "#f472b6",
    "#c084fc",
    "#4ade80",
    "#fb923c",
    "#ffffff",
  ];
  const left = (i * 19) % 100;
  const sizeW = 7 + (i % 4) * 3;
  const sizeH = 12 + (i % 3) * 6;
  const duration = 3.2 + (i % 5) * 0.65;
  const delay = (i % 8) * 0.28;
  const drift = (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 12);
  const spin = (i % 2 === 0 ? 1 : -1) * (540 + (i % 3) * 180);

  return {
    id: i,
    color: palette[i % palette.length],
    left,
    sizeW,
    sizeH,
    duration,
    delay,
    drift,
    spin,
  };
});

function RichConfetti() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      <style>{`
        @keyframes kemi-confetti-pour {
          0% {
            transform: translate3d(0, -12vh, 0) rotate(0deg);
            opacity: 1;
          }
          82% {
            opacity: 1;
          }
          100% {
            transform: translate3d(var(--drift), 108vh, 0) rotate(var(--spin));
            opacity: 0;
          }
        }
      `}</style>
      <Confetti />
      {CONFETTI_PIECES.map((piece) => {
        const pourDelay = (piece.delay * 0.45).toFixed(2);
        const pourDuration = (piece.duration * 0.85).toFixed(2);

        return (
          <span
            key={piece.id}
            style={
              {
                left: `${piece.left}%`,
                width: `${piece.sizeW}px`,
                height: `${piece.sizeH}px`,
                backgroundColor: piece.color,
                opacity: 0,
                "--drift": `${piece.drift}px`,
                "--spin": `${piece.spin}deg`,
                animation: `kemi-confetti-pour ${pourDuration}s cubic-bezier(0.22, 0.72, 0.36, 1) ${pourDelay}s 1 forwards`,
              } as React.CSSProperties
            }
            className="absolute top-0 rounded-[2px] shadow-sm"
          />
        );
      })}
    </div>
  );
}

export function BirthdayGift({ onReplay }: { onReplay: () => void }) {
  const [tunnelDone, setTunnelDone] = useState(false);
  const [runId, setRunId] = useState(0);

  const handleReplay = () => {
    setTunnelDone(false);
    setRunId((n) => n + 1);
    onReplay();
  };

  return (
    <>
      <StoryCard className="on-dark flex flex-col justify-center gap-5 overflow-hidden bg-[#160626] text-white">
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
            className="absolute -top-28 left-1/2 h-88 w-136 -translate-x-1/2 rounded-full opacity-85"
            style={{
              background:
                "radial-gradient(ellipse at 50% 35%, rgba(91, 33, 182, 0.55), rgba(46, 15, 79, 0.25) 60%, transparent 78%)",
            }}
          />
          <Burst className="top-6 right-4 opacity-85" />
          <div className="absolute inset-0 bg-linear-to-t from-[#120320]/85 via-plum/30 to-transparent" />
          <svg
            className="absolute inset-0 size-full opacity-[0.12] mix-blend-overlay"
            aria-hidden="true"
          >
            <filter id="gift-noise">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.85"
                numOctaves="3"
                stitchTiles="stitch"
              />
            </filter>
            <rect width="100%" height="100%" filter="url(#gift-noise)" />
          </svg>
        </div>

        {tunnelDone && <RichConfetti />}

        <div className="relative z-10">
          <h2 className="font-display text-[clamp(2.25rem,10vw,3rem)] leading-[0.94] font-extrabold tracking-tight">
            <Words text="A special birthday gift" />
          </h2>
          <p className="mt-2.5 max-w-72 text-sm leading-relaxed text-white/80">
            A curated Spotify playlist for you.
          </p>
        </div>

        <motion.div
          data-no-nav
          initial={false}
          animate={
            tunnelDone
              ? { y: 0, scale: 1, opacity: 1 }
              : { y: 40, scale: 0.92, opacity: 0 }
          }
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-h-[44dvh] overflow-hidden rounded-[1.75rem] border border-white/15 bg-plum/90 shadow-[0_22px_50px_rgba(0,0,0,0.45)]"
        >
          <div className="relative aspect-square max-h-[44dvh] w-full overflow-hidden">
            <Image
              src={SPOTIFY_PLAYLIST.cover}
              alt={SPOTIFY_PLAYLIST.alt}
              fill
              sizes="(min-width: 640px) 358px, 90vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#120320]/85 via-transparent to-transparent" />
            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#1DB954] uppercase">
                  {SPOTIFY_PLAYLIST.subtitle}
                </p>
                <p className="font-display text-2xl font-extrabold text-white">
                  {SPOTIFY_PLAYLIST.title}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="relative z-10 flex flex-col gap-2">
          <motion.a
            data-no-nav
            href={SPOTIFY_PLAYLIST.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            animate={tunnelDone ? { scale: [1, 1.035, 1] } : { scale: 1 }}
            transition={
              tunnelDone
                ? { duration: 1.9, repeat: Infinity, ease: "easeInOut" }
                : undefined
            }
            className={`${primary} flex w-full items-center justify-center bg-[#1DB954] text-[#0e021b] shadow-[0_0_28px_rgba(29,185,84,0.42)] transition hover:brightness-105 active:scale-[0.98]`}
          >
            Open playlist
          </motion.a>
          <button
            data-no-nav
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleReplay();
            }}
            className="min-h-11 w-full rounded-full px-6 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
          >
            Replay your year
          </button>
        </div>
      </StoryCard>

      <AnimatePresence>
        {!tunnelDone && (
          <CountdownTunnel key={runId} onComplete={() => setTunnelDone(true)} />
        )}
      </AnimatePresence>
    </>
  );
}
