import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Timeline } from "@/components/Timeline";
import { Memories } from "@/components/Memories";
import { Gallery } from "@/components/Gallery";
import { ImportantDates } from "@/components/ImportantDates";
import { LoveLetter } from "@/components/LoveLetter";
import { Quotes } from "@/components/Quotes";
import { InteractiveHearts } from "@/components/InteractiveHearts";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="relative z-10">
      <Navigation />
      <Hero />
      <Timeline />
      <Memories />
      <Gallery />
      <ImportantDates />
      <LoveLetter />
      <Quotes />
      <InteractiveHearts />
      <Footer />
    </main>
  );
}
