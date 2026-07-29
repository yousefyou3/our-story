"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";
import { isFeatureVisible } from "@/lib/content/features";
import { getTheme } from "@/lib/themes";

const classic = getTheme("classic").swatches;
const PARTY_COLORS = [classic.rose, classic.champagne, classic.pearl, classic.ink];

export function AnniversaryPartyMode() {
  useEffect(() => {
    if (!isFeatureVisible("anniversaryParty")) return;

    const burst = (x: number) => {
      confetti({
        particleCount: 28,
        spread: 70,
        startVelocity: 32,
        origin: { x, y: 0.65 },
        colors: PARTY_COLORS,
      });
    };

    const t1 = window.setTimeout(() => burst(0.2), 400);
    const t2 = window.setTimeout(() => burst(0.8), 700);
    const t3 = window.setTimeout(() => {
      confetti({
        particleCount: 40,
        spread: 100,
        origin: { x: 0.5, y: 0.4 },
        colors: PARTY_COLORS,
      });
    }, 1100);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  return null;
}

export function FunFeatures() {
  return (
    <>
      {isFeatureVisible("anniversaryParty") ? <AnniversaryPartyMode /> : null}
    </>
  );
}
