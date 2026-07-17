"use client";

import { motion } from "framer-motion";
import { loveLetter } from "@/data/letter";
import { SectionHeading } from "@/components/SectionHeading";

export function LoveLetter() {
  return (
    <section id="letter" className="relative z-10 py-24 md:py-32 section-padding">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Written softly"
          title="A Letter for You"
          description="Words reserved for the one who makes every season feel like home."
        />

        <motion.article
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="glass glow-ring relative overflow-hidden rounded-[2rem] px-6 py-10 md:px-14 md:py-16"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-52 w-52 rounded-full bg-blush/10 blur-3xl" />

          <p className="font-serif text-3xl text-gold-soft md:text-4xl">{loveLetter.greeting}</p>

          <div className="mt-8 space-y-6">
            {loveLetter.paragraphs.map((paragraph, index) => (
              <motion.p
                key={paragraph.slice(0, 24)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.7, delay: index * 0.12 }}
                className="font-serif text-xl leading-relaxed text-warm-white/90 md:text-2xl md:leading-[1.7]"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <div className="mt-12">
            <p className="text-sm tracking-[0.2em] text-beige/65">{loveLetter.closing}</p>
            <p className="mt-3 font-serif text-3xl text-gradient">{loveLetter.signature}</p>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
