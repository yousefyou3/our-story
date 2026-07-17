"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryImages } from "@/data/gallery";
import { SectionHeading } from "@/components/SectionHeading";
import { GalleryImage } from "@/components/GalleryImage";

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const open = activeIndex !== null;
  const active = activeIndex !== null ? galleryImages[activeIndex] : null;

  const close = useCallback(() => setActiveIndex(null), []);

  const next = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current + 1) % galleryImages.length;
    });
  }, []);

  const prev = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current - 1 + galleryImages.length) % galleryImages.length;
    });
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close, next, prev]);

  return (
    <section id="gallery" className="relative z-10 py-24 md:py-32 section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="In frames"
          title="Gallery"
          description="A masonry of moments. Replace the placeholders with your photographs whenever you're ready."
        />

        <div className="grid auto-rows-[12rem] grid-cols-1 gap-4 md:auto-rows-[14rem] md:grid-cols-3">
          {galleryImages.map((image, index) => (
            <GalleryImage
              key={image.id}
              image={image}
              index={index}
              onOpen={setActiveIndex}
            />
          ))}
        </div>
      </div>

      <Dialog.Root open={open} onOpenChange={(value) => !value && close()}>
        <AnimatePresence>
          {open && active ? (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild>
                <motion.div
                  className="fixed inset-0 z-[65] bg-black/85 backdrop-blur-md"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />
              </Dialog.Overlay>
              <Dialog.Content asChild>
                <motion.div
                  className="fixed inset-0 z-[66] flex items-center justify-center p-4 outline-none"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                >
                  <Dialog.Title className="sr-only">{active.title}</Dialog.Title>
                  <Dialog.Description className="sr-only">
                    Enlarged gallery image viewer
                  </Dialog.Description>

                  <div className="relative w-full max-w-5xl">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-charcoal">
                      <Image
                        src={active.src}
                        alt={active.alt}
                        fill
                        className="object-contain"
                        sizes="100vw"
                        priority
                      />
                    </div>
                    <p className="mt-4 text-center font-serif text-2xl text-warm-white">
                      {active.title}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={close}
                    className="absolute right-5 top-5 rounded-full border border-white/15 bg-white/10 p-2 text-warm-white"
                    aria-label="Close lightbox"
                  >
                    <X size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={prev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-white/10 p-3 text-warm-white md:left-8"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-white/10 p-3 text-warm-white md:right-8"
                    aria-label="Next image"
                  >
                    <ChevronRight size={20} />
                  </button>
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          ) : null}
        </AnimatePresence>
      </Dialog.Root>
    </section>
  );
}
