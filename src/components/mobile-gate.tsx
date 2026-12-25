"use client";

import { useEffect, useState } from "react";

export function MobileOnlyGate({ children }: { children: React.ReactNode }) {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <>
      <div className="block md:hidden">{children}</div>
      <main
        className={`${isDesktop ? "hidden md:flex" : "hidden"} min-h-dvh items-center justify-center p-6 text-center text-white`}
        style={{
          background:
            "linear-gradient(180deg, #2b0954 0%, #1b0536 55%, #120324 100%)",
        }}
      >
        <div className="max-w-sm space-y-2">
          <h1 className="font-display text-5xl font-semibold">Mobile only</h1>
          <p className="text-sm text-white/80">
            Sorry, but this experience is built for mobile phones alone. You can
            open this link on your mobile device to view it.
          </p>
        </div>
      </main>
    </>
  );
}
