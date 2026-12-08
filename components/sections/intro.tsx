"use client";

import { Reveal } from "@/components/ui/reveal";
import { ButtonLink, ButtonArrow } from "@/components/ui/button";
import { Squiggle } from "@/components/ui/squiggle";
import { Divider } from "@/components/ui/divider";

export function Intro() {
  return (
    <section id="intro" className="bg-canvas px-gutter pb-12 pt-section text-ink md:pb-16">
      <div className="mx-auto max-w-content md:text-center">
        <Divider className="mb-10 md:mb-12" />
        <h2 className="whitespace-nowrap font-serif text-headline md:text-display">
          <Reveal inline>Floral design studio for</Reveal>
          <Reveal inline delay={0.12} className="italic">
            <span className="text-bloom">creative</span> events &amp; brands
          </Reveal>
        </h2>

        <Reveal delay={0.25} className="mt-8 max-w-prose md:mx-auto md:mt-10">
          <p className="font-sans text-body text-ink-soft md:text-body-lg md:text-ink/85">
            At Flower Bunny, we create bold, playful, and unexpected designs &amp;{" "}
            <FloralExperiences /> that blend imagination with luxury
            craftsmanship. We love collaborating with individuals &amp; brands who
            want something outside the ordinary — those who dream big, with stories
            to tell, and who appreciate artistry and embrace beauty in all its forms.
          </p>
        </Reveal>

        <Reveal delay={0.4} className="mt-10 md:mt-12">
          <ButtonLink href="#contact" size="lg" className="w-full md:w-auto">
            Get In Touch
            <ButtonArrow />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

/** "floral experiences": italic serif with the bloom underline drawing in. */
function FloralExperiences() {
  return (
    <em className="relative inline-block whitespace-nowrap font-serif text-[1.15em] italic text-ink">
      floral experiences
      <Squiggle delay={0.9} />
    </em>
  );
}
