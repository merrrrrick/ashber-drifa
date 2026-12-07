"use client";

import { useState } from "react";
import { imageKitUrl } from "@/lib/imagekit";

interface BrideGalleryImageProps {
  src: string;
  alt: string;
}

export default function BrideGalleryImage({ src, alt }: BrideGalleryImageProps) {
  const [orientation, setOrientation] = useState<"landscape" | "portrait" | null>(null);
  const url = imageKitUrl(src, "w-1500,q-85,f-auto");

  if (!url) {
    return <span role="img" aria-label={alt} className="flex h-full w-full items-center justify-center bg-[var(--paper-deep)] text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">Image unavailable</span>;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt={alt}
      loading="lazy"
      decoding="async"
      onLoad={(event) => {
        const image = event.currentTarget;
        setOrientation(image.naturalWidth >= image.naturalHeight ? "landscape" : "portrait");
      }}
      className={orientation ? "bride-preview-" + orientation : "bride-preview-landscape"}
    />
  );
}
