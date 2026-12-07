"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ease } from "@/lib/motion";

const PATH = "M2 8 C 40 3, 80 11, 120 6 S 180 4, 198 7";

type SquiggleProps = {
  /**
   * "in-view": draws once when scrolled into view.
   * "hover": draws while the nearest `group` ancestor is hovered/focused.
   */
  trigger?: "in-view" | "hover";
  /** Seconds to wait before drawing (in-view only). */
  delay?: number;
  className?: string;
};

/**
 * The site's hand-drawn bloom underline. Place inside a `relative` element;
 * it sits just below the text and spans its full width.
 */
export function Squiggle({ trigger = "in-view", delay = 0, className }: SquiggleProps) {
  const reduceMotion = useReducedMotion();
  const svgClass = cn(
    "pointer-events-none absolute -bottom-1.5 left-0 h-2.5 w-full overflow-visible text-bloom",
    className
  );

  if (trigger === "hover") {
    return (
      <svg aria-hidden viewBox="0 0 200 12" preserveAspectRatio="none" className={svgClass}>
        {/* Hidden with opacity too: the round line cap would otherwise leave a dot. */}
        <path
          d={PATH}
          pathLength={1}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="opacity-0 [stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset,opacity] duration-700 ease-out-soft group-hover:opacity-100 group-hover:[stroke-dashoffset:0] group-focus-visible:opacity-100 group-focus-visible:[stroke-dashoffset:0]"
        />
      </svg>
    );
  }

  return (
    <svg aria-hidden viewBox="0 0 200 12" preserveAspectRatio="none" className={svgClass}>
      <motion.path
        d={PATH}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={{ pathLength: reduceMotion ? 1 : 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ delay, duration: 1.1, ease: ease.out }}
      />
    </svg>
  );
}
