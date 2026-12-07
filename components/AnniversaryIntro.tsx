"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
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
  const sceneRef = useRef<HTMLDivElement>(null);
  const svgHostRef = useRef<HTMLDivElement>(null);
  const cardCopyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const today = new Date();
    if (today.getMonth() !== 11 || today.getDate() !== 8) return;

    let cancelled = false;
    let timeline: gsap.core.Timeline | undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setPhase("opening");

    const loadAndAnimate = async () => {
      try {
        const response = await fetch("/anniversary-envelope.svg");
        if (!response.ok) throw new Error("Unable to load anniversary envelope SVG");
        const svgMarkup = await response.text();
        if (cancelled || !svgHostRef.current) return;

        svgHostRef.current.innerHTML = svgMarkup;
        const svg = svgHostRef.current.querySelector("svg");
        if (!svg) throw new Error("Anniversary envelope SVG is missing");

        svg.setAttribute("role", "img");
        svg.setAttribute("aria-label", "An envelope opening to reveal an anniversary card");
        svg.style.width = "100%";
        svg.style.height = "100%";
        svg.style.overflow = "visible";

        const byId = (id: string) => svg.querySelector<SVGElement>("#" + id);
        const textArt = byId("text");
        const arrow = byId("arrow");
        const button = byId("button");
        if (textArt) textArt.style.display = "none";
        if (arrow) arrow.style.display = "none";

        // Replace the reference project's round button with the DA monogram wax seal.
        if (button) {
          button.replaceChildren();
          const ns = "http://www.w3.org/2000/svg";
          const seal = document.createElementNS(ns, "circle");
          seal.setAttribute("cx", "723.36");
          seal.setAttribute("cy", "672.32");
          seal.setAttribute("r", "48");
          seal.setAttribute("fill", "#5b1724");
          seal.setAttribute("stroke", "#a9825a");
          seal.setAttribute("stroke-width", "4");
          const mark = document.createElementNS(ns, "image");
          mark.setAttribute("x", "694");
          mark.setAttribute("y", "643");
          mark.setAttribute("width", "58");
          mark.setAttribute("height", "58");
          mark.setAttribute("preserveAspectRatio", "xMidYMid meet");
          const markUrl = document.documentElement.dataset.theme === "dark" ? darkMonogram : lightMonogram;
          mark.setAttribute("href", markUrl);
          mark.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", markUrl);
          button.append(seal, mark);
          const updateSeal = () => {
            const url = document.documentElement.dataset.theme === "dark" ? darkMonogram : lightMonogram;
            mark.setAttribute("href", url);
            mark.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", url);
          };
          window.addEventListener("theme-change", updateSeal);
          cleanupTheme = () => window.removeEventListener("theme-change", updateSeal);
        }

        const envelopeParts = ["#pattern-top", "#closed", "#shadows-inner", "#pattern-bottom", "#accents", "#body", "#bottom-shadow"];
        // The original 500-unit drop is too large at desktop scale; preserve it on mobile.
        const isDesktop = window.matchMedia("(min-width: 601px)").matches;
        const revealDistance = isDesktop ? 340 : 500;
        gsap.set(["#pattern-top", "#paper"], { scaleY: 0, transformOrigin: "center bottom" });
        if (isDesktop) gsap.set("#paper", { y: -85 });
        gsap.set("#paper-mask", { y: 0 });
        gsap.set(envelopeParts, { y: 0 });
        gsap.set("#paper-mask-full", { autoAlpha: 0 });
        if (cardCopyRef.current) gsap.set(cardCopyRef.current, { autoAlpha: 0, y: 22 });

        timeline = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          onComplete: () => {
            if (!cancelled) {
              window.setTimeout(() => {
                if (cancelled) return;
                setPhase("leaving");
                window.setTimeout(() => {
                  if (cancelled) return;
                  setPhase("hidden");
                  window.dispatchEvent(new Event("anniversary-intro-complete"));
                }, 1000);
              }, 5000);
            }
          },
        });

        // Envelope opening and paper emergence, adapted from the linked GSAP timeline.
        timeline
          .to("#button", { autoAlpha: 0, scale: 0.35, transformOrigin: "center center", duration: 0.45 })
          .to("#closed", { scaleY: -1, transformOrigin: "center top", duration: 1.15, ease: "linear" }, "<")
          .to("#pattern-top", { scaleY: 1, transformOrigin: "center bottom", duration: 1.35, ease: "linear" }, "-=0.85")
          .to("#paper", { scaleY: 1, transformOrigin: "center bottom", duration: 1.45 }, "-=1.05")
          .to("#paper-mask", { y: "+=" + revealDistance, duration: 2.25 }, "-=0.55")
          .to(envelopeParts, { y: "+=" + revealDistance, duration: 2.35 }, "<")
          .to("#paper-mask-full", { autoAlpha: 1, duration: 0.01 }, "-=0.9")
          .fromTo("#shadows-inner", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.65 }, "-=0.5")
          .to(cardCopyRef.current, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power2.out" }, "-=1.35");
      } catch (error) {
        console.error(error);
        if (!cancelled) {
          setPhase("leaving");
          window.setTimeout(() => {
            if (!cancelled) {
              setPhase("hidden");
              window.dispatchEvent(new Event("anniversary-intro-complete"));
            }
          }, 1000);
        }
      }
    };

    let cleanupTheme = () => {};
    void loadAndAnimate();

    return () => {
      cancelled = true;
      cleanupTheme();
      timeline?.kill();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (phase === "hidden") return null;
  const anniversary = Math.max(1, new Date().getFullYear() - 2025);

  return (
    <div
      className={"anniversary-intro" + (phase === "leaving" ? " is-leaving" : "")}
      role="dialog"
      aria-modal="true"
      aria-label={ordinal(anniversary) + " wedding anniversary"}
    >
      <div className="anniversary-scene" ref={sceneRef}>
        <div className="anniversary-svg-stage" ref={svgHostRef} aria-hidden="true" />
        {/* The outer wrapper owns positioning/centering; GSAP only animates the inner element,
            so it can never overwrite the CSS translate(-50%, -50%) used to centre the copy. */}
        <div className="anniversary-card-copy">
          <div className="anniversary-card-copy-inner" ref={cardCopyRef}>
            <h1>Happy {ordinal(anniversary)}</h1>
            <p>Wedding Anniversary</p>
            <span className="anniversary-card-names">Ashber <i>&amp;</i> Drifa</span>
            <span className="anniversary-card-date">8 December</span>
          </div>
        </div>
      </div>
    </div>
  );
}