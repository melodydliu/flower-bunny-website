"use client";

import { motion } from "framer-motion";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-16 section-padding border-t border-gold/10">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Studio */}
          <div>
            <h3 className="font-serif text-2xl text-parchment mb-4">Flower Bunny</h3>
            <p className="font-sans font-light text-[13px] leading-relaxed text-parchment-muted max-w-xs">
              At Flower Bunny, we create bold, playful, and unexpected designs &amp; floral
              experiences that blend imagination with luxury craftsmanship.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold/60 mb-5">
              Navigate
            </p>
            <ul className="space-y-3">
              {[
                { label: "Services", id: "services" },
                { label: "Projects", id: "work" },
                { label: "About", id: "about" },
                { label: "Contact", id: "contact" },
              ].map(({ label: link, id }) => (
                <li key={link}>
                  <button
                    onClick={() => {
                      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="font-sans text-[13px] text-parchment-dim hover:text-gold transition-colors duration-300"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold/60 mb-5">
              Connect
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:melody@theflowerbunny.com"
                  className="font-sans text-[13px] text-parchment-dim hover:text-gold transition-colors duration-300"
                >
                  melody@theflowerbunny.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+19494270468"
                  className="font-sans text-[13px] text-parchment-dim hover:text-gold transition-colors duration-300"
                >
                  (949) 427-0468
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/the_flower_bunny"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[13px] text-parchment-dim hover:text-gold transition-colors duration-300"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-gold/10">
          <p className="font-sans text-[11px] text-parchment-muted/40">
            © {year} Flower Bunny. All rights reserved.
          </p>

          <p className="font-sans text-[11px] text-parchment-muted/40">
            <a
              href="https://pivotstudio.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-bloom transition-opacity duration-300 hover:opacity-70"
            >
              design by pivotstudio.app
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
