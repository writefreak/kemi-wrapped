"use client";
import { useCallback, useRef, useState } from "react";
import { story } from "@/data/story";
import { LetterSection } from "./LetterSection";
import {
  Closing,
  Moments,
  Opening,
  ShowedUp,
  ThankYou,
  TimeTogether,
  Traits,
} from "./Screens";
import { StoryShell } from "./StoryShell";

const screens = [
  "opening",
  "time",
  "showedUp",
  "traits",
  "moments",
  "thanks",
  "letter",
  "closing",
] as const;

const backgrounds: Record<(typeof screens)[number], string> = {
  opening: "bg-white",
  time: "bg-orange",
  showedUp: "bg-violet",
  traits: "bg-lime",
  moments: "bg-pink",
  thanks: "bg-lilac",
  letter: "bg-cream",
  closing: "bg-violet",
};

function SoundIconButton({
  muted,
  onToggle,
  ariaPressed,
}: {
  muted: boolean;
  onToggle: () => void;
  ariaPressed: boolean;
}) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      aria-label={muted ? "Unmute sound" : "Mute sound"}
      aria-pressed={ariaPressed}
      className="relative flex size-10 items-center justify-center rounded-full border border-white/25 bg-plum/60 text-white backdrop-blur-sm transition hover:bg-plum/80"
    >
      {muted ? (
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
      )}
    </button>
  );
}

export function Experience() {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(0);
  const [muted, setMuted] = useState(true);
  const [hasSong, setHasSong] = useState(story.song !== null);
  const audio = useRef<HTMLAudioElement>(null);
  const screen = screens[index];
  const holding = screen === "thanks" && revealed < story.thanks.length;

  const next = useCallback(() => {
    if (holding) setRevealed((n) => n + 1);
    else setIndex((i) => Math.min(i + 1, screens.length - 1));
  }, [holding]);
  const back = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), []);

  const play = () => audio.current?.play().catch(() => setHasSong(false));

  const begin = () => {
    play();
    setIndex(1);
  };

  const replay = () => {
    setRevealed(0);
    setIndex(0);
    if (audio.current) audio.current.currentTime = 0;
  };

  const toggleSound = () => {
    if (muted) play();
    setMuted(!muted);
  };

  const render = () => {
    switch (screen) {
      case "opening":
        return <Opening onBegin={begin} />;
      case "time":
        return <TimeTogether />;
      case "showedUp":
        return <ShowedUp />;
      case "traits":
        return <Traits />;
      case "moments":
        return <Moments />;
      case "thanks":
        return <ThankYou revealed={revealed} onReveal={next} />;
      case "letter":
        return <LetterSection letter={story.letter} onContinue={next} />;
      case "closing":
        return <Closing onReplay={replay} />;
    }
  };

  return (
    <>
      {story.song && (
        <audio
          ref={audio}
          src={story.song}
          muted={muted}
          preload="none"
          onError={() => setHasSong(false)}
        />
      )}
      <StoryShell
        index={index}
        total={screens.length}
        dark={backgrounds[screen] === "bg-violet"}
        background={backgrounds[screen]}
        tapToNavigate={screen !== "letter"}
        onNext={next}
        onBack={back}
        controls={
          hasSong && (
            <SoundIconButton
              ariaPressed={!muted}
              muted={muted}
              onToggle={toggleSound}
            />
          )
        }
      >
        {render()}
      </StoryShell>
    </>
  );
}
