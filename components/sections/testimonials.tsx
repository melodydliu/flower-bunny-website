"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { duration, ease } from "@/lib/motion";
import bgFlowers from "@/public/images/gallery/orange-bouquet.jpg";

type Testimonial = { name: string; quote: string };

// Copy is verbatim from theflowerbunny.com.
const testimonials: Testimonial[] = [
  {
    name: "Joey R.",
    quote:
      "I cannot say enough wonderful things about Flower Bunny. Our wedding day was beyond perfect, and the floral arrangements were a huge part of that. From the moment I shared my vision, she brought it to life in a way that exceeded all expectations. Every single detail was flawless. The flowers were fresh, vibrant, and smelled amazing. We received countless compliments on how beautiful everything looked. Thank you for making our special day even more magical! Melody Liu is truly a talented artist and we are so grateful for her expertise!",
  },
  {
    name: "Wendy Y.",
    quote:
      "Melody was so wonderful and created lasting beauty for my daughter and son-in-law's wedding. Her attention to details and willingness to help out in bringing such creative and gorgeous florals to their wedding was priceless! She is so sweet, as well as very easy to work with. Thank you Melody, for being a big part of helping their wedding day look so stunning with your gorgeous florals!",
  },
  {
    name: "Jaden N.",
    quote:
      "Our day was absolutely perfect and Flower Bunny was one of the reasons why! My inspiration photos were spot on to what Melody Liu created for us. We could not have asked for a better floral business! I highly recommend them so if you are having a difficult time deciding on a florist for your wedding (or any event), I PROMISE you will not be disappointed with Flower Bunny!",
  },
  {
    name: "Kasi T.",
    quote:
      "Melody was amazing to work with. She was able to capture exactly the type of vibe I was going for. She really puts her heart into her work. I absolutely loved everything she did.",
  },
  {
    name: "David C.",
    quote:
      "What else can we say other than we were blown away by Melody’s work. Our venue was already beautiful, but walking in for the first time with our dream floral arrangements took our breath away. It was so easy working with Melody - she took our vision board and ran with it exactly as we discussed, and also gave us various budget options. All the little touches, from the boutonnieres and corsages, to the flower decorations on the cake, were so lovely, and folks were so excited to take the centerpieces home!",
  },
];

export function Testimonials() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const count = testimonials.length;
  const go = (step: number) => setActive((i) => (i + step + count) % count);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      id="testimonials"
      aria-roledescription="carousel"
      aria-label="Testimonials"
      className="relative isolate overflow-hidden bg-canvas px-gutter py-section text-ink"
    >
      {/* Atmosphere: one of her bouquets, heavily blurred and washed into the
          cream, fading out at the top and bottom edges. Static (no motion),
          and loaded small since the blur hides any detail. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]"
      >
        <Image
          src={bgFlowers}
          alt=""
          fill
          sizes="480px"
          quality={50}
          className="scale-110 object-cover opacity-30 blur-3xl saturate-150"
        />
        {/* Soft cream veil behind the text column: color stays at the edges,
            the quote sits on a calmer, lighter field. */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_55%_50%,theme(colors.canvas.DEFAULT/0.7),transparent)]" />
      </div>

      <div className="mx-auto max-w-content">
        {/* Section label over a hairline with a short ink lead segment */}
        <Reveal>
          <div className="relative h-px bg-ink/25">
            <span className="absolute inset-y-0 left-0 w-24 bg-ink md:w-32" />
          </div>
          <h2 className="mt-4 font-sans text-eyebrow uppercase text-ink/70">Testimonials</h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:mt-20 md:grid-cols-12 md:gap-8">
          {/* Oversized, faint quote mark */}
          <span
            aria-hidden
            className="font-serif text-[4.5rem] leading-[0.7] text-bloom md:col-span-2 md:text-[8rem]"
          >
            &ldquo;
          </span>

          <div className="md:col-span-10 lg:col-span-9">
            {/* All quotes share one grid cell, so the block is always as tall
                as the longest quote and the controls never jump. */}
            <div className="grid" aria-live="polite">
              {testimonials.map((t, i) => {
                const isActive = i === active;
                return (
                  <motion.blockquote
                    key={t.name}
                    aria-hidden={!isActive}
                    initial={false}
                    animate={{ opacity: isActive ? 1 : 0, y: isActive || reduceMotion ? 0 : 10 }}
                    transition={{ duration: duration.base, ease: ease.out }}
                    className={cn(
                      "self-start font-serif text-quote text-ink [grid-area:1/1]",
                      !isActive && "pointer-events-none"
                    )}
                  >
                    {t.quote}
                  </motion.blockquote>
                );
              })}
            </div>

            {/* Progress: the ink segment slides to the current quote */}
            <div className="relative mt-12 h-px bg-ink/25 md:mt-16">
              <motion.span
                className="absolute inset-y-0 left-0 bg-ink"
                style={{ width: `${100 / count}%` }}
                initial={false}
                animate={{ x: `${active * 100}%` }}
                transition={{ duration: duration.base, ease: ease.out }}
              />
            </div>

            {/* Name + counter, arrows */}
            <div className="mt-6 flex items-center justify-between gap-6">
              <div className="grid">
                {testimonials.map((t, i) => (
                  <motion.p
                    key={t.name}
                    aria-hidden={i !== active}
                    initial={false}
                    animate={{ opacity: i === active ? 1 : 0 }}
                    transition={{ duration: duration.base, ease: ease.out }}
                    className="[grid-area:1/1]"
                  >
                    <span className="block font-serif text-body-lg font-medium text-ink">{t.name}</span>
                    <span className="mt-1 block font-sans text-eyebrow text-ink/70">
                      {pad(i + 1)} / {pad(count)}
                    </span>
                  </motion.p>
                ))}
              </div>

              <div className="flex shrink-0 gap-2">
                <ArrowButton direction="prev" onClick={() => go(-1)} />
                <ArrowButton direction="next" onClick={() => go(1)} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowButton({ direction, onClick }: { direction: "prev" | "next"; onClick: () => void }) {
  const Icon = direction === "prev" ? ArrowLeft : ArrowRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous testimonial" : "Next testimonial"}
      className="group grid size-11 place-items-center bg-canvas/80 text-ink ring-1 ring-ink/10 transition-colors duration-500 ease-out-soft hover:bg-ink hover:text-canvas focus-visible:bg-ink focus-visible:text-canvas focus-visible:outline-none md:size-12"
    >
      <Icon
        aria-hidden
        strokeWidth={1.25}
        className={cn(
          "size-4 transition-transform duration-500 ease-out-soft",
          direction === "prev" ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"
        )}
      />
    </button>
  );
}
