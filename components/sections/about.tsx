"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { Divider } from "@/components/ui/divider";
import { BotanicalFrame } from "@/components/ui/botanical-frame";
import melodyPhoto from "@/public/images/about/melody.jpg";

// Copy is verbatim from theflowerbunny.com.
const paragraphs = [
  "I’ve always felt that flowers hold a special kind of magic — the way they’re so effortlessly enchanting, how they transform a space, and how they can brighten someone’s day without saying a word. They’re an expressive art form with a kind of power and quiet presence you can’t find anywhere else.",
  "Through my work, I hope to channel the playful, joyful energy of flowers to create moments of magic — moments that invite people to pause, look twice, and appreciate the beautiful, fleeting things in life.",
  "Because at the end of the day, isn't that what it’s all about? Sharing love, connection, and noticing the wonder all around us.",
];

export function About() {
  return (
    <section id="about" className="overflow-x-clip bg-canvas px-gutter pb-section text-ink">
      <div className="mx-auto max-w-screen-xl">
        <Divider className="mb-16 md:mb-24" />

        <div className="grid items-center gap-20 md:grid-cols-12 md:gap-10">
          {/* Photo inside the hand-drawn botanical frame. Side padding leaves
              room for the flower (left) and berry sprigs (right), which
              spill past the photo's edges. */}
          <div className="group mx-auto w-full max-w-md py-12 pl-[16%] pr-[13%] md:col-span-6 md:max-w-none md:py-16 md:pl-[13%] md:pr-[11%]">
            <BotanicalFrame>
              <div className="absolute inset-0 overflow-hidden bg-canvas-deep">
                <Image
                  src={melodyPhoto}
                  alt="Melody Liu, floral artist, standing in front of a giant floral butterfly installation"
                  fill
                  placeholder="blur"
                  sizes="(min-width: 768px) 40vw, 75vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out-soft group-hover:scale-[1.03]"
                />
              </div>
            </BotanicalFrame>
          </div>

          {/* Letter */}
          <div className="md:col-span-6 md:col-start-7 lg:pl-4">
            <h2 className="whitespace-nowrap font-serif text-headline md:text-display">
              <Reveal inline className="inline-block">Meet the</Reveal>{" "}
              <Reveal inline delay={0.12} className="inline-block italic">
                designer
              </Reveal>
            </h2>

            <Reveal delay={0.2}>
              <p className="mt-6 font-serif text-title italic text-bloom md:mt-8 lg:whitespace-nowrap">
                We only live once, so why not stop to smell the roses?
              </p>
            </Reveal>

            <div className="mt-8 max-w-prose space-y-5 md:mt-10">
              {paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.1 * i}>
                  <p className="font-sans text-body text-ink-soft md:text-body-lg md:text-ink/85">{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <p className="mt-8 font-serif text-title italic md:mt-10">— xoxo, Melody</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
