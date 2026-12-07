"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { duration, ease } from "@/lib/motion";

/*
 * Center emblem: leaf · flower · leaf, on a 64×20 grid. Kept geometric
 * (rotated ellipses, mirrored almond leaves) so it stays crisp when small.
 */
const PETAL_ANGLES = [0, 72, 144, 216, 288];
const LEAF = "M25 10 C 21 6.6, 15 6.6, 9 10 C 15 13.4, 21 13.4, 25 10 Z";
const VEIN = "M24 10 L 11 10";

/**
 * Section divider: two long hairlines that fade out at their outer ends,
 * with a small botanical emblem at the center. On scroll, the petals open,
 * the leaves draw outward, then the hairlines extend.
 */
export function Divider({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const inView = { once: true, margin: "-60px" } as const;

  const draw = (delay: number) => ({
    initial: { pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: inView,
    transition: { delay, duration: 0.9, ease: ease.out },
  });

  const line = (origin: "left" | "right") => ({
    initial: { scaleX: reduceMotion ? 1 : 0 },
    whileInView: { scaleX: 1 },
    viewport: inView,
    transition: { delay: 0.6, duration: duration.slow * 1.2, ease: ease.out },
    style: { transformOrigin: origin },
  });

  return (
    <div aria-hidden className={cn("flex items-center justify-center gap-5 md:gap-6", className)}>
      <motion.span
        {...line("right")}
        className="h-px w-24 bg-gradient-to-l from-ink-faint to-transparent md:w-56"
      />
      <svg
        viewBox="0 0 64 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-[3.25rem] overflow-visible text-bloom md:h-5 md:w-16"
      >
        {/* Leaves: left, and mirrored right */}
        {[undefined, "translate(64 0) scale(-1 1)"].map((transform, side) => (
          <g key={side} transform={transform}>
            <motion.path d={LEAF} {...draw(0.35)} />
            <motion.path d={VEIN} strokeWidth="0.8" {...draw(0.55)} />
          </g>
        ))}

        {/* Flower */}
        {PETAL_ANGLES.map((angle, i) => (
          <motion.ellipse
            key={angle}
            cx="32"
            cy="6.4"
            rx="2"
            ry="3.4"
            transform={`rotate(${angle} 32 10)`}
            {...draw(i * 0.08)}
          />
        ))}
        <motion.circle
          cx="32"
          cy="10"
          r="1.3"
          fill="currentColor"
          stroke="none"
          initial={reduceMotion ? {} : { scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={inView}
          transition={{ delay: 0.35, duration: 0.6, ease: ease.out }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
      </svg>
      <motion.span
        {...line("left")}
        className="h-px w-24 bg-gradient-to-r from-ink-faint to-transparent md:w-56"
      />
    </div>
  );
}
