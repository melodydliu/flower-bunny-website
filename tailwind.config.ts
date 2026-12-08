import type { Config } from "tailwindcss";

/** Maps a type token name to its CSS variables (defined in app/globals.css). */
function typeToken(name: string): [string, { lineHeight: string; letterSpacing: string; fontWeight: string }] {
  return [
    `var(--text-${name})`,
    {
      lineHeight: `var(--text-${name}--lh)`,
      letterSpacing: `var(--text-${name}--ls)`,
      fontWeight: `var(--text-${name}--fw)`,
    },
  ];
}

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ── Brand tokens (from theflowerbunny.com) ───────────────── */
        canvas: {
          DEFAULT: "#EDE9E4", // page background, cream
          deep: "#E1D8CC", // linen, alternate section background
        },
        ink: {
          DEFAULT: "#170F0B", // primary text, warm near-black
          soft: "#7A6F6A", // secondary text, taupe
          faint: "#BDB4AF", // hairlines, disabled, stone
        },
        bloom: "#FF680A", // single accent, use sparingly

        /* ── Legacy dark theme: remove once every section is migrated ── */
        background: "#0E1117",
        foreground: "#F0EDE8",
        gold: {
          DEFAULT: "#C9A96E",
          light: "#DEC08C",
          dark: "#A88348",
        },
        botanical: {
          DEFAULT: "#5C7A5E",
          light: "#7A9E7C",
          dark: "#3E5540",
        },
        parchment: {
          DEFAULT: "#F0EDE8",
          dim: "#C8C4BC",
          muted: "#8A8580",
        },
        surface: {
          DEFAULT: "#161B22",
          raised: "#1E252F",
          high: "#252D38",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        /* Brand type scale. Values live in app/globals.css (:root --text-*)
           so they hot-reload; only add a name here when adding a new token. */
        wordmark: typeToken("wordmark"),
        logo: typeToken("logo"),
        eyebrow: typeToken("eyebrow"),
        display: typeToken("display"),
        headline: typeToken("headline"),
        title: typeToken("title"),
        quote: typeToken("quote"),
        "body-lg": typeToken("body-lg"),
        body: typeToken("body"),
        caption: typeToken("caption"),
        cta: typeToken("cta"),

        /* Legacy scale */
        "display-3xl": ["clamp(4rem, 12vw, 16rem)", { lineHeight: "0.88", letterSpacing: "-0.03em" }],
        "display-2xl": ["clamp(3.5rem, 8vw, 7rem)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        "display-xl": ["clamp(2.5rem, 6vw, 5rem)", { lineHeight: "1", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2rem, 4vw, 3.5rem)", { lineHeight: "1.05", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(1.5rem, 3vw, 2.5rem)", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
      },
      spacing: {
        "section": "clamp(5rem, 10vw, 9rem)",
        "gutter": "clamp(1.25rem, 5vw, 5rem)", // horizontal page padding
      },
      maxWidth: {
        prose: "38rem", // comfortable reading measure
        content: "72rem", // section content width
      },
      transitionTimingFunction: {
        "out-soft": "cubic-bezier(0.16, 1, 0.3, 1)", // mirrors ease.out in lib/motion.ts
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease forwards",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          from: { backgroundPosition: "-200% 0" },
          to: { backgroundPosition: "200% 0" },
        },
      },
      borderColor: {
        DEFAULT: "rgba(201, 169, 110, 0.2)",
      },
    },
  },
  plugins: [],
};

export default config;
