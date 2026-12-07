"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import heroImage from "@/public/images/hero/ballroom.jpg";
import { duration, ease, stagger } from "@/lib/motion";

const WORDMARK = "flower bunny";

const wordmark: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: stagger.letter, delayChildren: 0.4 } },
};

const letter: Variants = {
  hidden: { y: "45%", opacity: 0, rotate: 4 },
  visible: {
    y: "0%",
    opacity: 1,
    rotate: 0,
    transition: { duration: duration.slow, ease: ease.out },
  },
  // Petal-like bounce on hover/tap: each letter lifts and tilts in a ripple.
  bloom: (i: number) => ({
    y: ["0%", "-9%", "0%"],
    rotate: [0, i % 2 ? 3 : -3, 0],
    transition: { duration: 0.6, ease: ease.inOut, delay: i * 0.03 },
  }),
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-[100svh] min-h-[560px] overflow-hidden bg-ink"
    >
      {/* Photo: parallax on scroll (outer), slow ambient zoom (inner) */}
      <motion.div
        style={reduceMotion ? undefined : { y: imageY }}
        className="absolute inset-0 will-change-transform"
      >
        <motion.div
          // One slow zoom-in on load, then it rests (no endless off-screen animation).
          initial={{ scale: 1.08 }}
          animate={reduceMotion ? { scale: 1.08 } : { scale: 1.16 }}
          transition={{ duration: duration.ambient, ease: ease.out }}
          className="absolute inset-0"
        >
          <Image
            src={heroImage}
            alt="Floral installation in a ballroom: a giant lampshade crowned with coral blooms beneath a glass chandelier, surrounded by long tables of red and pink flowers"
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="object-cover object-[50%_40%]"
          />
        </motion.div>

        {/* Legibility: light overall tint, soft top shade for the nav, deeper bottom shade for the wordmark */}
        <div className="absolute inset-0 bg-ink/10" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ink/60 via-ink/20 to-transparent" />
      </motion.div>

      {/* Wordmark */}
      <motion.div
        style={reduceMotion ? undefined : { y: textY, opacity: fade }}
        className="relative flex h-full items-end justify-center px-gutter pb-[12svh] md:pb-[8svh]"
      >
        <motion.h1
          aria-label={WORDMARK}
          variants={wordmark}
          initial={reduceMotion ? "visible" : "hidden"}
          animate="visible"
          whileHover={reduceMotion ? undefined : "bloom"}
          whileTap={reduceMotion ? undefined : "bloom"}
          className="cursor-default select-none whitespace-nowrap font-serif text-wordmark text-canvas"
        >
          {WORDMARK.split("").map((char, i) => (
            <motion.span
              key={i}
              aria-hidden
              custom={i}
              variants={letter}
              className="inline-block origin-bottom"
            >
              {char === " " ? " " : char}
            </motion.span>
          ))}
        </motion.h1>
      </motion.div>

      {/* Scroll cue: a thin line that draws downward, no words */}
      <motion.div
        aria-hidden
        style={reduceMotion ? undefined : { opacity: fade }}
        className="absolute bottom-6 left-1/2 h-10 w-px -translate-x-1/2 overflow-hidden bg-canvas/20"
      >
        {!reduceMotion && (
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-canvas/80"
            initial={{ y: "-100%" }}
            animate={{ y: "200%" }}
            transition={{
              delay: 2,
              duration: 1.8,
              ease: ease.inOut,
              repeat: Infinity,
              repeatDelay: 0.6,
            }}
          />
        )}
      </motion.div>
    </section>
  );
}
