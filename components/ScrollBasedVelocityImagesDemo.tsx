"use client";

import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "@/registry/magicui/scroll-based-velocity";
import { imageKitUrl } from "@/lib/imagekit";

// Use the five chapter cover photographs, which are presented in landscape
// chapter cards, so every velocity-scroll image has a landscape composition.
const LANDSCAPE_IMAGES = [
  "ashber-drifa/groom/da-groom-17.jpg",
  "ashber-drifa/bride/da-bride-47.jpg",
  "ashber-drifa/nuptials/da-nuptials-13.jpg",
  "ashber-drifa/photoshoot/da-photoshoot-21.jpg",
  "ashber-drifa/reception/da-reception-37.jpg",
];

function ImageRow({ images }: { images: string[] }) {
  return (
    <>
      {images.map((src) => (
        <img
          key={src}
          src={imageKitUrl(src, "w-720,h-480,c-maintain_ratio,q-85,f-auto")}
          alt="Wedding celebration"
          width={360}
          height={240}
          loading="lazy"
          decoding="async"
          className="mx-3 inline-block aspect-[3/2] h-36 w-52 shrink-0 rounded-lg object-cover shadow-sm sm:mx-4 sm:h-40 sm:w-60"
        />
      ))}
    </>
  );
}

export default function ScrollBasedVelocityImagesDemo() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden py-5 sm:py-8">
      <ScrollVelocityContainer className="w-full">
        <ScrollVelocityRow baseVelocity={2} direction={1} className="py-2 sm:py-3">
          <ImageRow images={LANDSCAPE_IMAGES} />
        </ScrollVelocityRow>
        <ScrollVelocityRow baseVelocity={2} direction={-1} className="py-2 sm:py-3">
          <ImageRow images={[...LANDSCAPE_IMAGES].reverse()} />
        </ScrollVelocityRow>
      </ScrollVelocityContainer>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[var(--paper)] to-transparent sm:w-1/12" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[var(--paper)] to-transparent sm:w-1/12" />
    </div>
  );
}
