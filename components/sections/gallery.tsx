"use client";

import Image, { type StaticImageData } from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { duration, ease, stagger } from "@/lib/motion";

import flamingo from "@/public/images/gallery/flamingo-installation.jpg";
import headpiece from "@/public/images/gallery/floral-headpiece.jpg";
import restaurant from "@/public/images/gallery/restaurant-installation.jpg";
import schnauzer from "@/public/images/gallery/schnauzer-in-bloom.jpg";
import branches from "@/public/images/gallery/hanging-branches.jpg";
import bouquet from "@/public/images/gallery/orange-bouquet.jpg";
import weddingArch from "@/public/images/gallery/wedding-arch.jpg";
import heliconia from "@/public/images/gallery/heliconia-on-blue.jpg";
import orchidDress from "@/public/images/gallery/orchid-dress.jpg";
import tablescape from "@/public/images/gallery/pink-tablescape.jpg";
import ikebana from "@/public/images/gallery/purple-ikebana.jpg";
import moody from "@/public/images/gallery/moody-sculpture.jpg";

type Photo = {
  src: StaticImageData;
  alt: string;
  /** Crop ratio (width / height). Mixing ratios is what makes the grid uneven. */
  ratio: string;
};

const photos = {
  flamingo: { src: flamingo, ratio: "3 / 4", alt: "Pink flamingo sculptures made of flowers in front of a blush floral backdrop" },
  headpiece: { src: headpiece, ratio: "2 / 3", alt: "Model in a garden wearing an oversized floral headpiece and a flower-covered swimsuit" },
  restaurant: { src: restaurant, ratio: "9 / 16", alt: "Dried floral installation suspended over a candlelit restaurant dining room" },
  schnauzer: { src: schnauzer, ratio: "4 / 5", alt: "Schnauzer dog peeking out of a meadow of pink and white flowers" },
  branches: { src: branches, ratio: "2 / 3", alt: "Hanging installation of bare branches threaded with orange blooms" },
  bouquet: { src: bouquet, ratio: "1 / 1", alt: "Bride and groom holding a bold bouquet of peach roses, orange dahlias and bird of paradise" },
  weddingArch: { src: weddingArch, ratio: "3 / 4", alt: "Couple running hand in hand past a floral arch at a stone villa" },
  heliconia: { src: heliconia, ratio: "4 / 5", alt: "Heliconia and yellow orchids arranged against a vivid blue backdrop" },
  orchidDress: { src: orchidDress, ratio: "2 / 3", alt: "Dress sculpture made entirely of purple orchids at an indoor exhibition" },
  tablescape: { src: tablescape, ratio: "1 / 1", alt: "Pink and red tablescape with floral linens and white scalloped plates" },
  ikebana: { src: ikebana, ratio: "3 / 4", alt: "Sculptural purple ikebana arrangements on white plinths" },
  moody: { src: moody, ratio: "3 / 4", alt: "Autumnal floral sculpture with cascading amaranthus against a dark backdrop" },
} satisfies Record<string, Photo>;

type PhotoKey = keyof typeof photos;

/*
 * Columns are arranged by hand so each one adds up to (nearly) the same
 * height; the last photo in each column then stretches a few pixels so
 * every column ends flush. If you swap a photo, keep column totals close:
 * a photo's height is 1 / ratio (e.g. 3/4 -> 1.33, 1/1 -> 1).
 */
const layouts: { columns: PhotoKey[][]; className: string }[] = [
  {
    // Phones: 2 columns (totals 8.11 / 8.00)
    className: "grid grid-cols-2 gap-3 md:hidden",
    columns: [
      ["flamingo", "restaurant", "bouquet", "orchidDress", "schnauzer", "heliconia"],
      ["headpiece", "tablescape", "branches", "weddingArch", "ikebana", "moody"],
    ],
  },
  {
    // Desktop: 3 columns (totals 5.36 / 5.42 / 5.33)
    className: "hidden md:grid md:grid-cols-3 md:gap-5",
    columns: [
      ["restaurant", "bouquet", "weddingArch", "heliconia"],
      ["flamingo", "schnauzer", "headpiece", "ikebana"],
      ["orchidDress", "tablescape", "branches", "moody"],
    ],
  },
];

export function Gallery() {
  return (
    <section aria-label="Gallery" className="bg-canvas px-gutter pb-section">
      <div className="mx-auto max-w-screen-2xl">
        {layouts.map((layout, l) => (
          <div key={l} className={layout.className}>
            {layout.columns.map((column, c) => (
              <div
                key={c}
                // Middle column starts lower so the top edge stays uneven.
                className={`flex flex-col gap-3 md:gap-5 ${c === 1 ? "pt-10 md:pt-16" : ""}`}
              >
                {column.map((key, i) => (
                  <GalleryItem
                    key={key}
                    photo={photos[key]}
                    delay={c * stagger.item}
                    fill={i === column.length - 1}
                  />
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function GalleryItem({ photo, delay, fill }: { photo: Photo; delay: number; fill: boolean }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.figure
      // Rise in. Opacity + transform only, so it stays on the GPU while scrolling.
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay, duration: duration.slow, ease: ease.out }}
      // `fill`: last in its column, grows to make the column bottoms line up.
      className={`group relative overflow-hidden bg-canvas-deep ${fill ? "flex-1" : ""}`}
      style={{ aspectRatio: photo.ratio }}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        placeholder="blur"
        sizes="(min-width: 768px) 33vw, 50vw"
        className="object-cover transition-transform duration-[1200ms] ease-out-soft group-hover:scale-[1.04]"
      />
    </motion.figure>
  );
}
