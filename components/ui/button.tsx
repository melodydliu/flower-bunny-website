"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * The site's one button style. Use `Button` for real buttons (form submit)
 * and `ButtonLink` for in-page links that should look like buttons.
 *
 * Default: solid ink with a cream label. Hover: orange fills the box from the
 * bottom up and the label turns ink.
 */
const buttonVariants = cva(
  [
    "group relative isolate inline-flex items-center justify-center gap-3 overflow-hidden",
    "rounded-none font-sans text-cta uppercase whitespace-nowrap",
    "transition-colors duration-500 ease-out-soft",
    // The fill: sits behind the label and rises on hover/focus.
    "before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0",
    "before:rounded-[inherit] before:transition-transform before:duration-500 before:ease-out-soft",
    "hover:before:scale-y-100 focus-visible:before:scale-y-100",
    "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink focus-visible:ring-offset-4 focus-visible:ring-offset-canvas",
    "disabled:pointer-events-none disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        /** Solid ink with cream label; orange rises in on hover with an ink label. Default for calls-to-action. */
        outline:
          "border border-ink bg-ink text-canvas before:bg-bloom hover:border-bloom hover:text-ink focus-visible:border-bloom focus-visible:text-ink",
        /** Solid ink; fills with bloom. For the primary action in a form. */
        solid:
          "bg-ink text-canvas before:bg-bloom",
        /** Borderless text + arrow. Default for in-section calls-to-action. */
        // overflow-visible: no fill to clip, and the arrow needs room to slide out.
        text: "overflow-visible text-ink before:hidden",
        /** For use over photography. */
        "outline-light":
          "border border-canvas/80 text-canvas before:bg-canvas hover:text-ink focus-visible:text-ink",
      },
      size: {
        md: "h-12 px-8",
        lg: "h-14 px-10",
        /** No box: for the `text` variant. */
        inline: "h-auto px-0 py-1",
      },
    },
    defaultVariants: {
      variant: "outline",
      size: "md",
    },
  }
);

type ButtonVariantProps = VariantProps<typeof buttonVariants>;

/** Arrow that slides forward on hover. Add it as the last child of a button. */
export function ButtonArrow() {
  return (
    <ArrowRight
      aria-hidden
      strokeWidth={1.25}
      className="size-3.5 transition-transform duration-500 ease-out-soft group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5"
    />
  );
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonVariantProps {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Button.displayName = "Button";

export interface ButtonLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    ButtonVariantProps {
  href: string;
}

/** Button-styled link. In-page anchors (#contact) scroll smoothly. */
export function ButtonLink({ className, variant, size, href, onClick, ...props }: ButtonLinkProps) {
  return (
    <a
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || !href.startsWith("#")) return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
