"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { GalleryImage as GalleryImageType } from "@/data/gallery";
import { cn } from "@/lib/utils";

type GalleryImageProps = {
  image: GalleryImageType;
  index: number;
  onOpen: (index: number) => void;
};

export function GalleryImage({ image, index, onOpen }: GalleryImageProps) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(index)}
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay: index * 0.04 }}
      className={cn(
        "group relative overflow-hidden rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50",
        image.span === "tall" && "md:row-span-2",
        image.span === "wide" && "md:col-span-2"
      )}
      data-cursor="hover"
      aria-label={`Open ${image.title}`}
    >
      <div
        className={cn(
          "relative overflow-hidden",
          image.span === "tall" ? "aspect-[3/4] md:h-full md:min-h-[28rem]" : "aspect-[4/3]"
        )}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          loading="lazy"
          className="object-cover transition duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70 transition group-hover:opacity-90" />
        <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <p className="font-serif text-xl text-warm-white">{image.title}</p>
        </div>
      </div>
    </motion.button>
  );
}
