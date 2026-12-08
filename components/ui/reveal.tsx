"use client";

import { motion, useReducedMotion } from "framer-motion";
import { duration, ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Seconds to wait after entering the viewport. */
  delay?: number;
  /** Render as a block-level span (for use inside headings). */
  inline?: boolean;
};

/**
 * The site's one scroll-reveal: content rises gently into place the first
 * time it enters the viewport. Use this instead of one-off fade-ins.
 */
export function Reveal({ children, className, delay = 0, inline = false }: RevealProps) {
  const reduceMotion = useReducedMotion();
  const Component = inline ? motion.span : motion.div;

  return (
    <Component
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay, duration: duration.slow, ease: ease.out }}
      className={inline ? cn("block", className) : className}
    >
      {children}
    </Component>
  );
}
