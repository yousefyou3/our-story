"use client";

import { timelineEvents } from "@/data/timeline";
import { SectionHeading } from "@/components/SectionHeading";
import { TimelineCard } from "@/components/TimelineCard";

export function Timeline() {
  return (
    <section id="story" className="relative z-10 py-24 md:py-32 section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Chapter by chapter"
          title="Our Story Timeline"
          description="Milestones that still feel warm when we revisit them — a living archive of becoming us."
        />

        <div className="relative space-y-10 md:space-y-16">
          <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-gold/25 to-transparent md:block" />
          {timelineEvents.map((event, index) => (
            <TimelineCard key={event.id} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
