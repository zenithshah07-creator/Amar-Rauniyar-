"use client";

import Image from "next/image";
import { useState } from "react";

import { site } from "@/content/site";

/**
 * Renders the hero portrait defined in `site.photo` (`public/amar.png`) over a
 * borderless `#DDE6DF` circle with a pop-out head and bottom-curve clipping.
 * Falls back cleanly inside the circle if the image fails to load.
 */
export default function PhotoPanel() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="mx-auto w-full max-w-[450px]">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[9999px] rounded-b-[2rem] bg-[#DDE6DF]">

        {failed ? (
          <div className="absolute inset-x-0 bottom-0 z-10 flex aspect-square flex-col items-center justify-center gap-3 p-8 text-center">
            <span className="flex h-24 w-24 items-center justify-center rounded-full bg-white/75 font-display text-3xl text-brand">
              AR
            </span>
            <p className="text-sm font-semibold text-ink/80">
              [YOUR PROFESSIONAL PHOTO]
            </p>
            <p className="text-xs text-ink/60">
              Add transparent PNG at <code>public{site.photo}</code>
            </p>
          </div>
        ) : (
          <Image
            src={site.photo}
            alt={site.photoAlt}
            fill
            priority
            sizes="(min-width: 640px) 450px, 92vw"
            className="relative z-10 origin-top scale-[1.22] object-cover object-top mix-blend-multiply"
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  );
}
