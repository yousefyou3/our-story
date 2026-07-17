"use client";

import { memories } from "@/data/memories";
import { SectionHeading } from "@/components/SectionHeading";
import { MemoryCard } from "@/components/MemoryCard";

export function Memories() {
  return (
    <section id="memories" className="relative z-10 py-24 md:py-32 section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Kept close"
          title="Memories"
          description="Fragments of ordinary magic — the kind that becomes precious only after you live it."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {memories.map((memory, index) => (
            <MemoryCard key={memory.id} memory={memory} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
