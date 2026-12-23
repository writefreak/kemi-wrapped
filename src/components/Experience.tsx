"use client";
import { useCallback, useRef, useState } from "react";
import { story } from "@/data/story";
import { LetterSection } from "./LetterSection";
import { Closing, Moments, Opening, ShowedUp, ThankYou, TimeTogether, Traits } from "./Screens";
import { StoryShell } from "./StoryShell";

const screens = ["opening", "time", "showedUp", "traits", "moments", "thanks", "letter", "closing"] as const;

const backgrounds: Record<(typeof screens)[number], string> = {
  opening: "bg-violet", time: "bg-orange", showedUp: "bg-violet", traits: "bg-lime",
  moments: "bg-pink", thanks: "bg-lilac", letter: "bg-cream", closing: "bg-violet",
};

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
      case "opening": return <Opening onBegin={begin} />;
      case "time": return <TimeTogether />;
      case "showedUp": return <ShowedUp />;
      case "traits": return <Traits />;
      case "moments": return <Moments />;
      case "thanks": return <ThankYou revealed={revealed} onReveal={next} />;
      case "letter": return <LetterSection letter={story.letter} onContinue={next} />;
      case "closing": return <Closing onReplay={replay} />;
    }
  };

  return (
    <>
      {story.song && <audio ref={audio} src={story.song} muted={muted} preload="none" onError={() => setHasSong(false)} />}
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
            <button type="button" onClick={toggleSound} aria-pressed={!muted} className="min-h-11 rounded-full bg-white/85 px-4 text-sm font-semibold text-plum">
              {muted ? "Sound off" : "Sound on"}
            </button>
          )
        }
      >
        {render()}
      </StoryShell>
    </>
  );
}
