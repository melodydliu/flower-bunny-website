import Image, { type StaticImageData } from "next/image";
import rolex from "@/public/images/logos/rolex.png";
import hermes from "@/public/images/logos/hermes.png";
import gucci from "@/public/images/logos/gucci.png";
import modernLuxury from "@/public/images/logos/modern-luxury.png";
import nohoHome from "@/public/images/logos/noho-home.png";
import floristsReview from "@/public/images/logos/florists-review.png";
import voyageLa from "@/public/images/logos/voyage-la.png";
import fleursDeVilles from "@/public/images/logos/fleurs-de-villes.png";
import tiffany from "@/public/images/logos/tiffany.png";

type Logo = {
  name: string;
  src: StaticImageData;
  /**
   * Optical height in px at desktop size. Stacked marks (crest + name) need
   * more height than long single-line wordmarks to carry the same visual weight.
   */
  height: number;
};

// Order matches theflowerbunny.com.
const logos: Logo[] = [
  { name: "Rolex", src: rolex, height: 42 },
  { name: "Hermès", src: hermes, height: 42 },
  { name: "Gucci", src: gucci, height: 42 },
  { name: "Modern Luxury", src: modernLuxury, height: 24 },
  { name: "Noho Home", src: nohoHome, height: 46 },
  { name: "Florists' Review", src: floristsReview, height: 17 },
  { name: "VoyageLA", src: voyageLa, height: 23 },
  { name: "Fleurs de Villes", src: fleursDeVilles, height: 22 },
  { name: "Tiffany & Co.", src: tiffany, height: 19 },
];

export function Marquee() {
  return (
    <section aria-label="Clients and press" className="bg-canvas pb-section pt-4">
      <div
        className="mx-auto overflow-hidden md:max-w-4xl motion-reduce:overflow-visible"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        }}
      >
        {/* Two identical rows side by side; the track slides left by one row's width and loops. */}
        <div className="animate-marquee flex w-max items-center hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center">
          <LogoRow />
          <LogoRow ariaHidden />
        </div>
      </div>
    </section>
  );
}

function LogoRow({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <ul
      aria-hidden={ariaHidden || undefined}
      className={`flex shrink-0 items-center [--logo-scale:0.8] md:[--logo-scale:1] motion-reduce:flex-wrap motion-reduce:justify-center ${
        ariaHidden ? "motion-reduce:hidden" : ""
      }`}
    >
      {logos.map((logo) => (
        <li key={logo.name} className="px-7 py-3 md:px-11">
          <Image
            src={logo.src}
            alt={ariaHidden ? "" : logo.name}
            sizes="200px"
            style={{ height: `calc(${logo.height}px * var(--logo-scale))`, width: "auto" }}
            className="opacity-60 transition-opacity duration-500 ease-out-soft md:hover:opacity-100"
          />
        </li>
      ))}
    </ul>
  );
}
