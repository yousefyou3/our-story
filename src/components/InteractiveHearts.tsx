"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";

type Burst = {
  id: number;
  x: number;
  y: number;
  size: number;
  rotate: number;
  color: string;
};

const COLORS = ["#c9a227", "#c98b93", "#f7f1e8", "#d9cbb8"];

export function InteractiveHearts() {
  const [bursts, setBursts] = useState<Burst[]>([]);

  const spawn = useCallback((event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const id = Date.now() + Math.random();

    const next: Burst[] = Array.from({ length: 7 }, (_, i) => ({
      id: id + i,
      x: x + (Math.random() - 0.5) * 40,
      y: y + (Math.random() - 0.5) * 24,
      size: 12 + Math.random() * 18,
      rotate: -30 + Math.random() * 60,
      color: COLORS[i % COLORS.length],
    }));

    setBursts((current) => [...current, ...next].slice(-48));
    window.setTimeout(() => {
      setBursts((current) => current.filter((item) => item.id < id || item.id > id + 6));
    }, 1400);
  }, []);

  return (
    <section
      id="together"
      data-gsap="fade-up"
      className="relative z-10 cursor-pointer py-24 md:py-32 section-padding"
      onClick={spawn}
      data-cursor="hover"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Tap the air"
          title="Leave a Little Heart"
          description="Click anywhere in this section. Every tap sends a soft constellation of affection into the air."
        />

        <div className="glass relative min-h-[22rem] overflow-hidden rounded-[2rem] border border-gold/15">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,162,39,0.12),transparent_55%)]" />
          <div className="relative flex h-full min-h-[22rem] items-center justify-center px-6 text-center">
            <p className="max-w-md font-serif text-2xl text-warm-white/85 md:text-3xl">
              Click anywhere — and watch love float.
            </p>
          </div>

          <AnimatePresence>
            {bursts.map((burst) => (
              <motion.span
                key={burst.id}
                className="pointer-events-none absolute select-none"
                style={{
                  left: burst.x,
                  top: burst.y,
                  fontSize: burst.size,
                  color: burst.color,
                  textShadow: `0 0 18px ${burst.color}`,
                }}
                initial={{ opacity: 0, y: 0, scale: 0.6, rotate: burst.rotate }}
                animate={{ opacity: [0, 1, 0], y: -90 - Math.random() * 40, scale: 1.15 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.25, ease: "easeOut" }}
              >
                ♥
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
