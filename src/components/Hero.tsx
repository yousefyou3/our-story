"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/data/site";
import { MagneticButton } from "@/components/MagneticButton";
import { daysTogether } from "@/lib/dates";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });
  const shiftX = useTransform(springX, [0, 1], [-24, 24]);
  const shiftY = useTransform(springY, [0, 1], [-16, 16]);
  const together = daysTogether(siteConfig.relationshipStartDate);

  const onMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width);
    mouseY.set((event.clientY - rect.top) / rect.height);
  };

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={onMove}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden section-padding"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{ x: shiftX, y: shiftY }}
      >
        <Image
          src="/images/hero/hero-atmosphere.svg"
          alt=""
          fill
          priority
          className="object-cover opacity-70"
          sizes="100vw"
        />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-black/55 to-black" />

      <div className="relative z-10 mx-auto max-w-5xl pt-24 text-center">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.7 }}
          className="mb-5 text-xs uppercase tracking-[0.42em] text-gold/85"
        >
          {siteConfig.coupleNames.you} & {siteConfig.coupleNames.partner}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.85, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-[clamp(3.4rem,10vw,7.5rem)] leading-[0.95] tracking-tight text-gradient"
        >
          {siteConfig.heroTitle}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.05, duration: 0.75 }}
          className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-beige/80 md:text-lg"
        >
          {siteConfig.heroSubtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.25, duration: 0.7 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <MagneticButton href="#story">Begin the story</MagneticButton>
          <p className="text-sm tracking-wide text-warm-white/55">
            {together.toLocaleString()} days written in light
          </p>
        </motion.div>
      </div>

      <motion.a
        href="#story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-beige/60"
        data-cursor="hover"
        aria-label="Scroll to story"
      >
        <span className="text-[10px] uppercase tracking-[0.35em]">Scroll</span>
        <ChevronDown className="animate-[scrollPulse_1.8s_ease-in-out_infinite]" size={18} />
      </motion.a>
    </section>
  );
}
