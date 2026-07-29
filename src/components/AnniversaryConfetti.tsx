"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";
import { siteConfig } from "@/data/site";
import { importantDates } from "@/data/dates";
import { isAnniversaryToday } from "@/lib/dates";
import { getTheme } from "@/lib/themes";

const classic = getTheme("classic").swatches;
const CONFETTI_COLORS = [classic.rose, classic.champagne, classic.pearl, classic.ink];

export function AnniversaryConfetti() {
  useEffect(() => {
    const anniversary = importantDates.find((item) => item.type === "anniversary");
    const shouldCelebrate =
      (anniversary && isAnniversaryToday(anniversary.date)) ||
      isAnniversaryToday(siteConfig.relationshipStartDate);

    if (!shouldCelebrate) return;

    const end = Date.now() + 2500;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: CONFETTI_COLORS,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: CONFETTI_COLORS,
      });

      if (Date.now() < end) requestAnimationFrame(frame);
    };

    frame();
  }, []);

  return null;
}
