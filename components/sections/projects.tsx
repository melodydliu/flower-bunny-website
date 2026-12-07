"use client";

import { useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { Divider } from "@/components/ui/divider";
import { cn } from "@/lib/utils";
import { duration, ease } from "@/lib/motion";

import dressJungle from "@/public/images/projects/enchanted-dress-jungle.jpg";
import dressDetail from "@/public/images/projects/enchanted-dress-detail.jpg";
import linesIkebana from "@/public/images/projects/lines-form-ikebana.jpg";
import linesPalms from "@/public/images/projects/lines-form-palms.jpg";
import octopus from "@/public/images/projects/octopus-sculpture.jpg";
import octopusSteps from "@/public/images/projects/octopus-sculpture-steps.jpg";

type Photo = { src: StaticImageData; alt: string };

type Project = {
  title: string;
  description: string;
  main: Photo;
  detail: Photo;
};

// Copy is verbatim from theflowerbunny.com.
const projects: Project[] = [
  {
    title: "Enchanted Floral Dress",
    description:
      "Stunning photoshoot in a lush Hawaiian jungle-scape with our model wearing a whimsical dress made entirely of fresh flowers.",
    main: {
      src: dressJungle,
      alt: "Model in a dense green jungle, arms outstretched, wearing a dress made entirely of fresh flowers",
    },
    detail: {
      src: dressDetail,
      alt: "Close-up of the floral dress: layered purple, white and yellow blooms",
    },
  },
  {
    title: "A Study of Lines & Form",
    description:
      "The challenge was to work with only 2-3 floral ingredients while still making a statement - a testament to elegance and beauty in simplicity.",
    main: {
      src: linesIkebana,
      alt: "Minimal arrangement of sweeping dark leaves and pale orchids on a white plinth",
    },
    detail: {
      src: linesPalms,
      alt: "Sculptural palm-leaf arrangements curling over white plinths",
    },
  },
  {
    title: "Floral Octopus Sculpture",
    description:
      "We had the absolute pleasure of creating Sally the Floral Octopus for this year's annual Aloha Swim fashion show hosted by Modern Luxury Hawaii.",
    main: {
      src: octopus,
      alt: "Sally the Floral Octopus: a giant octopus sculpture covered in pink, peach and blue flowers",
    },
    detail: {
      src: octopusSteps,
      alt: "Sally the Floral Octopus on display at the top of a flower-lined staircase",
    },
  },
];

export function Projects() {
  return (
    <section id="work" className="bg-canvas px-gutter pb-section text-ink">
      <div className="mx-auto max-w-screen-xl">
        <Divider className="mb-10 md:mb-12" />
        <h2 className="text-center font-serif text-display text-balance">
          <Reveal inline>A peek at some</Reveal>
          <Reveal inline delay={0.12} className="italic">
            recent projects
          </Reveal>
        </h2>

        <div className="mt-16 space-y-28 md:mt-24 md:space-y-40">
          {projects.map((project, i) => (
            <ProjectSpread key={project.title} project={project} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * One project: main photo with an offset hairline frame, a detail photo
 * overlapping its lower corner (collage), and the caption alongside.
 * `flip` mirrors the layout so spreads alternate down the page.
 */
function ProjectSpread({ project, flip }: { project: Project; flip: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // The detail photo travels a little faster than the page: a sense of depth.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const detailY = useTransform(scrollYProgress, [0, 1], ["18%", "-18%"]);

  // Main photo wipes open from the outer edge of the page: a cream curtain
  // shrinks toward the inner edge (transform only, no clip-path repaints).
  const curtainOrigin = flip ? "left" : "right";

  return (
    <article
      ref={ref}
      className="group grid items-center gap-16 md:grid-cols-12 md:gap-8"
    >
      {/* Photos */}
      <div
        className={cn(
          "relative md:col-span-7",
          flip ? "md:order-2 md:col-start-6" : "md:col-start-1"
        )}
      >
        <div className={cn("relative isolate w-[82%] md:w-[78%]", flip && "ml-auto")}>
          {/* Offset hairline frame; drifts further out on hover */}
          <div
            aria-hidden
            className={cn(
              "absolute inset-0 -z-10 border border-ink/30 transition-transform duration-700 ease-out-soft",
              flip
                ? "translate-x-3 translate-y-3 group-hover:translate-x-5 group-hover:translate-y-5"
                : "-translate-x-3 translate-y-3 group-hover:-translate-x-5 group-hover:translate-y-5"
            )}
          />
          <div className="relative aspect-[4/5] overflow-hidden bg-canvas-deep">
            <Image
              src={project.main.src}
              alt={project.main.alt}
              fill
              placeholder="blur"
              sizes="(min-width: 768px) 45vw, 82vw"
              className="object-cover transition-transform duration-[1200ms] ease-out-soft group-hover:scale-[1.03]"
            />
            <motion.div
              aria-hidden
              initial={{ scaleX: 1 }}
              whileInView={{ scaleX: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: reduceMotion ? 0.6 : 1.4, ease: ease.out }}
              style={{ transformOrigin: curtainOrigin }}
              className="absolute inset-0 bg-canvas will-change-transform"
            />
          </div>
        </div>

        {/* Detail photo, overlapping the main photo's lower inner corner */}
        <motion.div
          style={reduceMotion ? undefined : { y: detailY }}
          className={cn(
            "absolute -bottom-10 will-change-transform z-10 w-[44%] md:-bottom-14 md:w-[38%]",
            flip ? "left-0" : "right-0"
          )}
        >
          <motion.div
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.5, duration: duration.slow, ease: ease.out }}
            className="relative aspect-[3/4] overflow-hidden bg-canvas-deep ring-[6px] ring-canvas md:ring-8"
          >
            <Image
              src={project.detail.src}
              alt={project.detail.alt}
              fill
              placeholder="blur"
              sizes="(min-width: 768px) 25vw, 44vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Caption */}
      <Reveal
        delay={0.3}
        className={cn(
          "pt-8 text-center md:col-span-4 md:pt-0 md:text-left",
          flip ? "md:order-1 md:col-start-1" : "md:col-start-9"
        )}
      >
        <h3 className="font-serif text-title">{project.title}</h3>
        <p className="mx-auto mt-4 max-w-prose font-sans text-body-lg text-ink/85 md:mx-0">
          {project.description}
        </p>
      </Reveal>
    </article>
  );
}
