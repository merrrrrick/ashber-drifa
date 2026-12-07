"use client";

import { useEffect, useState } from "react";
import { imageKitUrl } from "@/lib/imagekit";

type Phase = "hidden" | "opening" | "leaving";

const lightMonogram = imageKitUrl("ashber-drifa/hero/monogram.png", "w-240,h-240,q-90,f-auto");
const darkMonogram = imageKitUrl("ashber-drifa/hero/monogram_white.png", "w-240,h-240,q-90,f-auto");

function ordinal(value: number) {
  const lastTwo = value % 100;
  if (lastTwo >= 11 && lastTwo <= 13) return value + "th";
  switch (value % 10) {
    case 1: return value + "st";
    case 2: return value + "nd";
    case 3: return value + "rd";
    default: return value + "th";
  }
}

export default function AnniversaryIntro() {
  const [phase, setPhase] = useState<Phase>("hidden");
  const [monogram, setMonogram] = useState(lightMonogram);

  useEffect(() => {
    const now = new Date();
    if (now.getMonth() !== 11 || now.getDate() !== 8 || now.getFullYear() < 2026) return;

    const syncTheme = () => {
      setMonogram(document.documentElement.dataset.theme === "dark" ? darkMonogram : lightMonogram);
    };
    syncTheme();
    setPhase("opening");

    const themeListener = () => syncTheme();
    window.addEventListener("theme-change", themeListener);
    const exitTimer = window.setTimeout(() => setPhase("leaving"), 7600);
    const finishTimer = window.setTimeout(() => setPhase("hidden"), 8600);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("theme-change", themeListener);
      window.clearTimeout(exitTimer);
      window.clearTimeout(finishTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (phase === "hidden") return null;

  const anniversary = new Date().getFullYear() - 2025;

  return (
    <div
      className={"anniversary-intro" + (phase === "leaving" ? " is-leaving" : "")}
      role="dialog"
      aria-modal="true"
      aria-label={ordinal(anniversary) + " wedding anniversary"}
    >
      <div className="anniversary-scene">
        <div className="anniversary-copy" aria-live="polite">
          <p className="anniversary-kicker">A day worth celebrating</p>
          <h1>Happy {ordinal(anniversary)}<br />Wedding Anniversary</h1>
          <span className="anniversary-rule" />
          <p className="anniversary-names">Ashber <span>&</span> Drifa</p>
        </div>

        <div className="anniversary-envelope-wrap" aria-hidden="true">
          <div className="anniversary-card">
            <div className="anniversary-card-inner">
              <span className="anniversary-card-small">With love, always</span>
              <span className="anniversary-card-title">Happy {ordinal(anniversary)}</span>
              <span className="anniversary-card-subtitle">Wedding Anniversary</span>
              <span className="anniversary-card-names">Ashber <i>&</i> Drifa</span>
              <span className="anniversary-card-date">8 December</span>
            </div>
          </div>

          <div className="anniversary-envelope">
            <div className="anniversary-envelope-back" />
            <div className="anniversary-envelope-front">
              <span className="anniversary-envelope-ornament anniversary-ornament-left">❧</span>
              <span className="anniversary-envelope-ornament anniversary-ornament-right">❧</span>
              <span className="anniversary-envelope-center-ornament">❦</span>
            </div>
            <div className="anniversary-envelope-flap">
              <span className="anniversary-flap-ornament">❦</span>
            </div>
            <div className="anniversary-wax-seal">
              {monogram ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={monogram} alt="" />
              ) : (
                <span>A<span>&</span>D</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
