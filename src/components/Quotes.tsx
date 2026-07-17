"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { quotes } from "@/data/quotes";
import { SectionHeading } from "@/components/SectionHeading";

export function Quotes() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % quotes.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  const quote = quotes[index];

  return (
    <section id="quotes" className="relative z-10 py-24 md:py-32 section-padding">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Echoes" title="Words We Keep" />

        <div className="glass relative min-h-[18rem] overflow-hidden rounded-[2rem] px-6 py-12 text-center md:px-12">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={quote.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.55 }}
              className="mx-auto max-w-3xl"
            >
              <p className="font-serif text-3xl leading-snug text-warm-white md:text-4xl">
                “{quote.text}”
              </p>
              <footer className="mt-8 text-xs uppercase tracking-[0.32em] text-gold/75">
                {quote.author}
              </footer>
            </motion.blockquote>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-center gap-2">
            {quotes.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show quote ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-8 bg-gold" : "w-2 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
