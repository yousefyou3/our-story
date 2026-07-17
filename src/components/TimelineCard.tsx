"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { TimelineEvent } from "@/data/timeline";
import { formatDisplayDate } from "@/lib/dates";

type TimelineCardProps = {
  event: TimelineEvent;
  index: number;
};

export function TimelineCard({ event, index }: TimelineCardProps) {
  const isLeft = index % 2 === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40, x: isLeft ? -24 : 24 }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`relative grid gap-6 md:grid-cols-[1fr_auto_1fr] md:items-center ${
        isLeft ? "" : "md:[&>*:first-child]:col-start-3"
      }`}
    >
      <div
        className={`glass glow-ring overflow-hidden rounded-3xl ${
          isLeft ? "md:col-start-1" : "md:col-start-3"
        }`}
      >
        {event.image ? (
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={event.image}
              alt={event.title}
              fill
              className="object-cover transition duration-700 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          </div>
        ) : null}
        <div className="p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.28em] text-gold/80">
            {formatDisplayDate(event.date)}
          </p>
          <h3 className="mt-3 font-serif text-2xl text-warm-white md:text-3xl">{event.title}</h3>
          <p className="mt-4 text-sm leading-relaxed text-beige/75 md:text-base">
            {event.description}
          </p>
        </div>
      </div>

      <div className="relative mx-auto hidden h-full w-px bg-gradient-to-b from-transparent via-gold/50 to-transparent md:block">
        <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_18px_rgba(201,162,39,0.7)]" />
      </div>

      <div className="hidden md:block" aria-hidden />
    </motion.article>
  );
}
