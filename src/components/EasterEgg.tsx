"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/site";

export function EasterEgg() {
  const [unlocked, setUnlocked] = useState(false);
  const progress = useRef<string[]>([]);

  useEffect(() => {
    const onNavClick = (event: Event) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest<HTMLAnchorElement>("a[href^='#']");
      if (!link) return;

      const key = link.getAttribute("href")?.replace("#", "");
      if (!key) return;

      progress.current = [...progress.current, key].slice(-siteConfig.secretSequence.length);

      const matched = siteConfig.secretSequence.every(
        (step, index) => progress.current[index] === step
      );

      if (matched) {
        setUnlocked(true);
        window.setTimeout(() => setUnlocked(false), 4200);
        progress.current = [];
      }
    };

    document.addEventListener("click", onNavClick);
    return () => document.removeEventListener("click", onNavClick);
  }, []);

  return (
    <AnimatePresence>
      {unlocked ? (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[75] flex items-center justify-center bg-black/55 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="glass glow-ring mx-6 max-w-md rounded-3xl px-8 py-10 text-center"
            initial={{ scale: 0.9, y: 16, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
          >
            <p className="text-xs uppercase tracking-[0.35em] text-gold/80">Secret found</p>
            <h3 className="mt-4 font-serif text-3xl text-warm-white">
              You found our little constellation.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-beige/75">
              Hidden in plain sight — just like the best parts of us.
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
