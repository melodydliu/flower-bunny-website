"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { Squiggle } from "@/components/ui/squiggle";
import { Divider } from "@/components/ui/divider";
import { ButtonLink, ButtonArrow } from "@/components/ui/button";
import { duration, ease, stagger } from "@/lib/motion";

import weddingsEvents from "@/public/images/services/weddings-events.jpg";
import brandsEditorial from "@/public/images/services/brands-editorial.jpg";
import privateClients from "@/public/images/services/private-clients.jpg";

type Service = {
  title: string;
  description: string;
  image: StaticImageData;
  alt: string;
};

// Copy is verbatim from theflowerbunny.com.
const services: Service[] = [
  {
    title: "Weddings & Events",
    description:
      "Immersive florals for experiential brand activations, VIP and intimate events & weddings.",
    image: weddingsEvents,
    alt: "Bride and groom embracing on a lawn in Hawaii beneath hanging floral garlands and leis",
  },
  {
    title: "Brands & Editorial",
    description:
      "Expressive, art-driven florals for photoshoots, film, TV & visual storytelling.",
    image: brandsEditorial,
    alt: "Playful arrangement with looping stems of orange blooms against a green polka-dot backdrop",
  },
  {
    title: "Private Clients",
    description:
      "Bespoke floral decor to elevate hotels, retail, corporate, luxury residences & more.",
    image: privateClients,
    alt: "Grand curved staircase lined with cascading pink and blush florals",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-canvas px-gutter pb-section text-ink">
      <div className="mx-auto max-w-screen-xl">
        <Divider className="mb-10 md:mb-12" />
        <h2 className="font-serif text-display md:text-center">
          <Reveal inline>
            Creative <em className="italic">services</em>
          </Reveal>
        </h2>

        <ul className="mt-14 grid gap-16 md:mt-20 md:grid-cols-3 md:gap-6 lg:gap-8">
          {services.map((service, i) => (
            <ServiceArch key={service.title} service={service} index={i} />
          ))}
        </ul>

        <Reveal className="mt-16 flex md:mt-20 md:justify-center">
          <ButtonLink href="#contact" size="lg" className="w-full md:w-auto">
            Get In Touch
            <ButtonArrow />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

/*
 * The arch is a plain rounded-top mask (no animated clip-path: animating a
 * clip-path over a moving photo repaints every frame and glitches on phones).
 * The window fades and rises in instead; it only uses opacity and transform.
 */
const frame: Variants = {
  closed: { opacity: 0, y: 24 },
  open: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: duration.slow, ease: ease.out },
  }),
};

const outline: Variants = {
  closed: { opacity: 0 },
  open: (delay: number) => ({
    opacity: 1,
    transition: { delay: delay + 0.9, duration: duration.slow, ease: ease.out },
  }),
};

const caption: Variants = {
  closed: { opacity: 0, y: 16 },
  open: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: delay + 0.5, duration: duration.slow, ease: ease.out },
  }),
};

function ServiceArch({ service, index }: { service: Service; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduceMotion = useReducedMotion();

  // Photo drifts upward inside the arch as the card scrolls past.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  const delay = index * stagger.item * 1.5;

  // Parallax only where there is a mouse and room for it; on phones the
  // scroll-linked transform stutters during momentum scrolling.
  const [parallax, setParallax] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (hover: hover)");
    const update = () => setParallax(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <motion.li
      ref={ref}
      custom={delay}
      initial={reduceMotion ? "open" : "closed"}
      whileInView="open"
      viewport={{ once: true, margin: "-80px" }}
      className="group mx-auto w-full max-w-md md:max-w-none"
    >
      <div className="relative isolate">
      {/* Hairline arch outline, offset up-right; drifts further out on hover. */}
      <motion.div
        aria-hidden
        variants={outline}
        custom={delay}
        className="absolute inset-0 -z-10 translate-x-2 -translate-y-2 rounded-t-full border border-ink/30 transition-transform duration-700 ease-out-soft group-hover:translate-x-4 group-hover:-translate-y-4 md:translate-x-3 md:-translate-y-3 md:group-hover:translate-x-5 md:group-hover:-translate-y-5"
      />
      <motion.div
        variants={frame}
        custom={delay}
        className="relative isolate aspect-[2/3] transform-gpu overflow-hidden rounded-t-full bg-canvas-deep"
      >
        <motion.div
          style={parallax && !reduceMotion ? { y: imageY } : undefined}
          className="absolute -inset-y-[10%] inset-x-0 will-change-transform"
        >
          <Image
            src={service.image}
            alt={service.alt}
            fill
            placeholder="blur"
            sizes="(min-width: 768px) 33vw, 90vw"
            className="object-cover transition-transform duration-700 ease-out-soft md:group-hover:scale-[1.04]"
          />
        </motion.div>
      </motion.div>
      </div>

      <motion.div variants={caption} custom={delay} className="mt-8 md:text-center">
        <h3 className="font-serif text-title">
          <span className="relative inline-block">
            {service.title}
            <Squiggle trigger="hover" />
          </span>
        </h3>
        <p className="mt-4 max-w-xs font-sans text-body text-ink-soft md:mx-auto">
          {service.description}
        </p>
      </motion.div>
    </motion.li>
  );
}
