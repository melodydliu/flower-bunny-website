"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { BOTANICAL_FRAME_PATHS } from "@/lib/botanical-frame-paths";
import { cn } from "@/lib/utils";

/*
 * Hand-authored botanical line-art frame (ruffled flower top-left, berry
 * sprigs bottom-right) around a 4:5 photo. The children fill the photo
 * opening; the line art overlays it and spills past its edges, so give the
 * wrapper some side room. Lines draw in, in the artwork's own order, once the
 * frame scrolls into view (CSS in globals.css: .botanical-*).
 */

// Artwork geometry: 680 × 800 canvas, 480 × 600 opening at (100, 100).
// The overlay is sized relative to the photo opening.
const OVERLAY = {
  left: `${(-100 / 480) * 100}%`,
  top: `${(-100 / 600) * 100}%`,
  width: `${(680 / 480) * 100}%`,
  height: `${(800 / 600) * 100}%`,
};

export function BotanicalFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div ref={ref} data-drawn={inView} className={cn("relative aspect-[4/5]", className)}>
      {children}
      <svg
        aria-hidden
        viewBox="0 0 680 800"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={OVERLAY}
        className="pointer-events-none absolute overflow-visible text-ink"
      >
        <g>
          {BOTANICAL_FRAME_PATHS.map((p, i) => (
            <path key={i} d={p.d} pathLength={1} strokeWidth={p.w} className="botanical-path"
              style={{ "--delay": `${p.delay}s` } as React.CSSProperties} />
          ))}
        </g>
      </svg>
    </div>
  );
}
