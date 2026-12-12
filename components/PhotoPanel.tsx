"use client";

import Image from "next/image";
import { useState } from "react";

import { site } from "@/content/site";

/**
 * Shows the professional photo. Until a real image exists at
 * public/photos/amar.jpg this falls back to a clearly marked placeholder,
 * so the page never shows a broken image.
 */
export default function PhotoPanel() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-sage">
      {failed ? (
        <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
          <span className="flex h-24 w-24 items-center justify-center rounded-full border border-brand/25 bg-white/75 font-display text-3xl text-brand">
            AR
          </span>
          <p className="text-sm font-semibold text-ink/80">
            [YOUR PROFESSIONAL PHOTO]
          </p>
          <p className="text-xs text-ink/60">
            Add it at <code>public/photos/amar.jpg</code>
          </p>
        </div>
      ) : (
        <Image
          src={site.photo}
          alt={site.photoAlt}
          fill
          priority
          sizes="(min-width: 1024px) 38vw, 92vw"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
