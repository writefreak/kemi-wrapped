"use client";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { story, type Moment } from "@/data/story";
import { Counter } from "./Counter";
import { Burst, Confetti, Words } from "./Kinetic";
import { PhotoMoment } from "./PhotoMoment";
import { item, StoryCard } from "./StoryCard";

const primary = "min-h-14 rounded-full px-8 text-lg font-semibold";

export function Opening({ onBegin }: { onBegin: () => void }) {
  return (
    <StoryCard className="on-dark justify-end text-white">
      <Burst className="top-[22%] right-8" />
      <h1 className="relative font-display text-[6.5rem] leading-[0.82] font-extrabold tracking-tighter">
        <Words text={story.title} />
      </h1>
      <motion.p variants={item} className="relative mt-6 mb-8 max-w-72 text-lg leading-relaxed">{story.opening}</motion.p>
      <motion.button variants={item} whileTap={{ scale: 0.96 }} type="button" onClick={onBegin} className={`${primary} relative bg-lime text-plum`}>Tap to begin</motion.button>
    </StoryCard>
  );
}

export function TimeTogether() {
  return (
    <StoryCard className="justify-center">
      <h2 className="font-display text-4xl leading-none font-bold"><Words text="This year, we spent about" /></h2>
      <div className="-mx-7 my-6 -rotate-6 bg-plum py-3 text-center text-orange">
        <Counter to={story.hours.total} className="font-display text-[10rem] leading-none font-extrabold tracking-tighter" />
      </div>
      <p className="text-right font-display text-5xl leading-none font-extrabold"><Words text="hours together." delay={1.2} /></p>
      <motion.p variants={item} transition={{ delay: 1.8 }} className="mt-10 text-lg leading-relaxed font-medium">{story.hours.sentence}</motion.p>
    </StoryCard>
  );
}

export function ShowedUp() {
  return (
    <StoryCard className="on-dark justify-center text-center text-white">
      <motion.div initial={{ scale: 0.3, rotate: -12 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", bounce: 0, duration: 1.8, delay: 0.3 }}>
        <Counter to={story.showedUp.total} className="font-display text-[11.5rem] leading-none font-extrabold tracking-tighter text-lime" />
      </motion.div>
      <h2 className="mt-4 font-display text-4xl leading-tight font-bold"><Words text={story.showedUp.label} delay={1.4} /></h2>
      <motion.p variants={item} transition={{ delay: 2.4 }} className="mx-auto mt-16 max-w-72 text-lg leading-relaxed">{story.showedUp.sentence}</motion.p>
    </StoryCard>
  );
}

const rankColours = ["bg-violet text-white", "bg-plum text-white", "bg-pink", "bg-orange", "bg-white"];

export function Traits() {
  return (
    <StoryCard className="overflow-y-auto">
      <h2 className="mb-5 font-display text-4xl leading-none font-extrabold"><Words text="Your top five, according to me" /></h2>
      <ol className="space-y-2">
        {story.traits.map((trait, i) => (
          <motion.li
            key={trait.name}
            initial={{ x: i % 2 ? "110%" : "-110%" }}
            animate={{ x: 0 }}
            transition={{ type: "spring", bounce: 0, duration: 0.9, delay: 0.8 + (story.traits.length - 1 - i) * 0.4 }}
            className={`flex items-center gap-4 rounded-2xl px-4 ${i === 0 ? "py-5" : "py-2.5"} ${rankColours[i % rankColours.length]}`}
          >
            <span className="font-display text-5xl font-extrabold">{i + 1}</span>
            <div>
              <h3 className={`font-display leading-none font-bold ${i === 0 ? "text-4xl" : "text-2xl"}`}>{trait.name}</h3>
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
      <div ref={scroller} className="h-full overflow-y-auto px-6 pt-[calc(env(safe-area-inset-top)+4.5rem)] pb-32">
        <h2 className="mb-6 font-display text-5xl leading-none font-extrabold"><Words text="Moments I am keeping" /></h2>
        <div className="space-y-24">
          {story.moments.map((moment, i) => (
            <PhotoMoment key={moment.id} moment={moment} container={scroller} index={i} total={story.moments.length} onOpen={() => setOpen(moment)} />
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
            <motion.div layoutId={`photo-${open.id}`} className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image src={open.image} alt={open.alt} fill sizes="(min-width: 640px) 358px, 95vw" className="object-cover" />
            </motion.div>
            <p className="mt-6 text-lg leading-relaxed">{open.caption}</p>
            <button type="button" autoFocus onClick={() => setOpen(null)} className={`${primary} mt-6 bg-white text-plum`}>Close photo</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const noteColours = ["bg-white -rotate-2", "bg-lime rotate-2", "bg-pink -rotate-1", "bg-orange rotate-1"];

export function ThankYou({ revealed, onReveal }: { revealed: number; onReveal: () => void }) {
  const more = revealed < story.thanks.length;
  return (
    <StoryCard className="overflow-y-auto">
      <h2 className="font-display text-6xl leading-[0.9] font-extrabold tracking-tight"><Words text="Thank you for staying" /></h2>
      <ul aria-live="polite" className="mt-8 space-y-2">
        {story.thanks.slice(0, revealed).map((line, i) => (
          <motion.li key={line} initial={{ scale: 1.6, y: -60, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} transition={{ type: "spring", bounce: 0, duration: 0.6 }}>
            <p className={`rounded-xl px-5 py-3 leading-snug font-semibold shadow-lg shadow-plum/15 ${noteColours[i % noteColours.length]}`}>{line}</p>
          </motion.li>
        ))}
      </ul>
      {more && (
        <button type="button" onClick={onReveal} className={`${primary} mt-auto shrink-0 bg-plum text-white`}>
          {revealed === 0 ? "Tap to read why" : "Tap for one more"}
        </button>
      )}
    </StoryCard>
  );
}

export function Closing({ onReplay }: { onReplay: () => void }) {
  const date = new Date(`${story.birthday}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long" });
  return (
    <StoryCard className="on-dark justify-center">
      <Confetti />
      <motion.div
        initial={{ rotateY: -110, scale: 0.6 }}
        animate={{ rotateY: 0, scale: 1 }}
        transition={{ type: "spring", bounce: 0, duration: 1.4, delay: 0.3 }}
        className="rounded-t-[10rem] rounded-b-3xl bg-cream px-6 pt-20 pb-8 text-center shadow-2xl shadow-plum/40"
      >
        <h2 className="font-display text-6xl leading-[0.9] font-extrabold text-violet"><Words text={`Happy birthday, ${story.name}`} delay={0.9} /></h2>
        <p className="mt-6 text-lg leading-relaxed">{story.closing}</p>
        <p className="mt-6 font-display text-lg font-bold">
          {story.fullName}
          <br />
          <time dateTime={story.birthday}>{date}</time>
        </p>
      </motion.div>
      <motion.button variants={item} whileTap={{ scale: 0.96 }} type="button" onClick={onReplay} className={`${primary} mt-8 bg-lime text-plum`}>Replay your year</motion.button>
    </StoryCard>
  );
}
