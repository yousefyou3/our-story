"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer data-gsap="fade-up" className="relative z-10 border-t border-white/5 py-16 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mx-auto flex max-w-6xl flex-col items-center text-center"
      >
        <p className="font-serif text-3xl text-gradient md:text-4xl">{siteConfig.footerMessage}</p>
        <p className="mt-5 text-sm tracking-[0.28em] text-beige/55">
          {siteConfig.coupleNames.you} × {siteConfig.coupleNames.partner}
        </p>
        <p className="mt-8 text-xs text-warm-white/35">
          © {new Date().getFullYear()} {siteConfig.brand}. Made with devotion.
        </p>
      </motion.div>
    </footer>
  );
}
