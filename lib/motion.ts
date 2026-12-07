/**
 * Motion tokens. Every animation on the site pulls from here so the
 * whole thing moves with one personality: soft, unhurried, a little playful.
 */

type Bezier = [number, number, number, number];

export const ease: Record<"out" | "inOut", Bezier> = {
  /** Default: long, soft settle. Mirrors Tailwind's `ease-out-soft`. */
  out: [0.16, 1, 0.3, 1],
  /** For things that loop or travel back and forth. */
  inOut: [0.65, 0, 0.35, 1],
};

export const duration = {
  fast: 0.3,
  base: 0.8,
  slow: 1.2,
  /** Ambient, barely-noticeable motion (e.g. hero photo drift). */
  ambient: 24,
} as const;

export const stagger = {
  /** Delay between letters in a wordmark reveal. */
  letter: 0.045,
  /** Delay between items in a list (menu links, cards). */
  item: 0.08,
} as const;
