"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { duration, ease, stagger } from "@/lib/motion";

const navLinks: { label: string; href: string; accent?: boolean }[] = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact", accent: true },
];

const EMAIL = "melody@theflowerbunny.com";
const PHONE = "(949) 427-0468";

/**
 * Transparent over the hero (cream text, no logo: the big wordmark is the
 * logo there); once you scroll past the hero it settles into solid cream with
 * ink text, a hairline and the small logo. On phones the links fold into a
 * full-screen cream menu.
 */
export function Navigation() {
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    // The hero is one screen tall; switch just before its bottom edge.
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight - 96);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Lock page scroll while the menu is open; Escape closes it.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  // Solid look past the hero, or whenever the phone menu is open.
  const solid = pastHero || open;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-700 ease-out-soft",
          solid ? "border-ink/10 bg-canvas text-ink" : "border-transparent bg-transparent text-canvas",
          open && "border-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-screen-xl items-center justify-between px-gutter md:h-20">
          {/* Small logo: hidden while the hero wordmark is on screen */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setOpen(false);
              window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
            }}
            aria-hidden={!solid}
            tabIndex={solid ? 0 : -1}
            className={cn(
              "font-serif text-logo lowercase transition-opacity duration-700 ease-out-soft hover:text-bloom",
              solid ? "opacity-100" : "pointer-events-none opacity-0"
            )}
          >
            flower bunny
          </a>

          {/* Desktop links */}
          <nav aria-label="Main" className="hidden items-center gap-10 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  go(link.href);
                }}
                className={cn("group relative py-1 font-sans text-cta uppercase", link.accent && "text-bloom")}
              >
                {link.label}
                <span
                  aria-hidden
                  className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-bloom transition-transform duration-500 ease-out-soft group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Phone menu toggle: two hairlines that cross into an X */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative -mr-2 grid size-10 place-items-center md:hidden"
          >
            <span
              aria-hidden
              className={cn(
                "absolute h-px w-6 bg-current transition-transform duration-500 ease-out-soft",
                open ? "rotate-45" : "-translate-y-[4px]"
              )}
            />
            <span
              aria-hidden
              className={cn(
                "absolute h-px w-6 bg-current transition-transform duration-500 ease-out-soft",
                open ? "-rotate-45" : "translate-y-[4px]"
              )}
            />
          </button>
        </div>
      </header>

      {/* Phone menu: full-screen cream overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration.fast, ease: ease.out }}
            className="fixed inset-0 z-40 flex flex-col bg-canvas px-gutter pb-10 pt-28 text-ink md:hidden"
          >
            <nav aria-label="Main" className="flex flex-1 flex-col justify-center gap-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    go(link.href);
                  }}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * stagger.item, duration: duration.base, ease: ease.out }}
                  className={cn(
                    "font-serif text-display italic transition-colors duration-300 hover:text-bloom",
                    link.accent && "text-bloom"
                  )}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: duration.base, ease: ease.out }}
              className="space-y-1 border-t border-ink/10 pt-6 font-sans text-body text-ink-soft"
            >
              <a href={`mailto:${EMAIL}`} className="block hover:text-ink">{EMAIL}</a>
              <a href="tel:+19494270468" className="block hover:text-ink">{PHONE}</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
