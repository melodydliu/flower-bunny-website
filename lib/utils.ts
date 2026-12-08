import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Tell tailwind-merge about our custom type-scale tokens, otherwise it treats
// e.g. `text-cta` as a color and drops it when combined with `text-ink`.
// Keep in sync with `fontSize` in tailwind.config.ts.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "wordmark",
            "logo",
            "eyebrow",
            "display",
            "headline",
            "title",
            "quote",
            "body-lg",
            "body",
            "caption",
            "cta",
            "display-3xl",
            "display-2xl",
            "display-xl",
            "display-lg",
            "display-md",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
