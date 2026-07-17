"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Memory } from "@/data/memories";
import { formatDisplayDate } from "@/lib/dates";

type MemoryCardProps = {
  memory: Memory;
  index: number;
};

export function MemoryCard({ memory, index }: MemoryCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="group glass glow-ring overflow-hidden rounded-[1.75rem]"
      data-cursor="hover"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={memory.image}
          alt={memory.title}
          fill
          loading="lazy"
          className="object-cover transition duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 transition duration-500 group-hover:opacity-100" />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold/85">
            {formatDisplayDate(memory.date)}
          </p>
          <h3 className="mt-2 font-serif text-2xl text-warm-white">{memory.title}</h3>
          <p className="mt-3 max-h-0 overflow-hidden text-sm leading-relaxed text-beige/80 opacity-0 transition-all duration-500 group-hover:max-h-28 group-hover:opacity-100">
            {memory.description}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
