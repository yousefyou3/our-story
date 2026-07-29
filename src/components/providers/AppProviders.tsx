"use client";

import { SmoothScroll } from "./SmoothScroll";
import { GsapReveal } from "./GsapReveal";
import { LoadingScreen } from "@/components/LoadingScreen";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import { ScrollProgress } from "@/components/ScrollProgress";
import { AnimatedCursor } from "@/components/AnimatedCursor";
import { MusicPlayer } from "@/components/MusicPlayer";
import { AnniversaryConfetti } from "@/components/AnniversaryConfetti";
import { FunFeatures } from "@/components/features/FunFeatures";
import { EasterEgg } from "@/components/EasterEgg";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScroll>
      <GsapReveal />
      <LoadingScreen />
      <BackgroundEffects />
      <ScrollProgress />
      <AnimatedCursor />
      <MusicPlayer />
      <AnniversaryConfetti />
      <FunFeatures />
      <EasterEgg />
      <div className="theme-pattern" aria-hidden />
      <div className="noise-overlay" aria-hidden />
      {children}
    </SmoothScroll>
  );
}
