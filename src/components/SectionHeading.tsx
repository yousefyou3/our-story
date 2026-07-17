"use client";

import { motion } from "framer-motion";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 md:mb-16 ${align === "center" ? "text-center mx-auto max-w-3xl" : "text-left max-w-2xl"}`}
    >
      {eyebrow ? (
        <p className="mb-4 text-xs uppercase tracking-[0.35em] text-gold/80">{eyebrow}</p>
      ) : null}
      <h2 className="font-serif text-4xl leading-tight text-warm-white md:text-6xl">{title}</h2>
      {description ? (
        <p className="mt-5 text-base leading-relaxed text-beige/75 md:text-lg">{description}</p>
      ) : null}
    </motion.div>
  );
}
