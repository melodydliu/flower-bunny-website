"use client";

import { Reveal } from "@/components/ui/reveal";
import { Divider } from "@/components/ui/divider";

const INSTAGRAM = "https://www.instagram.com/the_flower_bunny";
const EMAIL = "melody@theflowerbunny.com";

const links = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-canvas px-gutter pb-10 text-ink">
      <div className="mx-auto max-w-screen-xl">
        <Divider className="mb-16 md:mb-20" />

        {/* Copy is verbatim from theflowerbunny.com. */}
        <Reveal className="text-center">
          <h2 className="font-serif text-display">
            Follow me on <em>Instagram</em>
          </h2>
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative mt-6 inline-block py-1 font-sans text-cta uppercase text-bloom"
          >
            @the_flower_bunny
            <span
              aria-hidden
              className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-bloom transition-transform duration-500 ease-out-soft group-hover:scale-x-100 group-focus-visible:scale-x-100"
            />
          </a>
        </Reveal>

        {/* Closing row */}
        <div className="mt-24 flex flex-col items-center gap-6 border-t border-ink/10 pt-8 text-center md:mt-32 md:flex-row md:justify-between md:text-left">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="font-serif text-logo lowercase transition-colors duration-300 hover:text-bloom"
          >
            flower bunny
          </a>

          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="font-sans text-cta uppercase text-ink-soft transition-colors hover:text-ink">
                {l.label}
              </a>
            ))}
          </nav>

          <p className="font-sans text-caption text-ink-soft">
            <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-ink">{EMAIL}</a>
            <span aria-hidden className="mx-2">·</span>© {year} Flower Bunny
          </p>
        </div>
      </div>
    </footer>
  );
}
