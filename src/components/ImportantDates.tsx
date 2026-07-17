"use client";

import { motion } from "framer-motion";
import { CalendarHeart, Gift, Heart, Sparkles, Star } from "lucide-react";
import { importantDates } from "@/data/dates";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/SectionHeading";
import { Countdown } from "@/components/Countdown";
import { daysTogether, daysUntil, formatDisplayDate } from "@/lib/dates";

const icons = {
  meeting: Sparkles,
  date: Heart,
  anniversary: CalendarHeart,
  birthday: Gift,
  other: Star,
};

export function ImportantDates() {
  const together = daysTogether(siteConfig.relationshipStartDate);

  return (
    <section id="dates" className="relative z-10 py-24 md:py-32 section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Marked in gold"
          title="Important Dates"
          description="The days we circle forever — with living countdowns that keep the calendar feeling alive."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass glow-ring mb-8 rounded-[2rem] p-8 text-center md:p-12"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-gold/80">Days together</p>
          <p className="mt-4 font-serif text-6xl text-gradient md:text-7xl">
            {together.toLocaleString()}
          </p>
          <p className="mt-4 text-sm text-beige/70">
            Since {formatDisplayDate(siteConfig.relationshipStartDate)}
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {importantDates.map((item, index) => {
            const Icon = icons[item.type];
            const remaining = daysUntil(item.date);

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: index * 0.05 }}
                className="glass group rounded-3xl p-6 transition duration-500 hover:-translate-y-1 hover:border-gold/30"
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div className="rounded-2xl border border-gold/20 bg-gold/10 p-3 text-gold-soft">
                    <Icon size={18} />
                  </div>
                  <Countdown days={remaining} />
                </div>
                <h3 className="font-serif text-2xl text-warm-white">{item.title}</h3>
                <p className="mt-2 text-xs uppercase tracking-[0.24em] text-gold/70">
                  {formatDisplayDate(item.date)}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-beige/75">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
