"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const STAR_COUNT = 60;
const PARTICLE_COUNT = 18;

function seeded(n: number) {
  const x = Math.sin(n * 999) * 10000;
  return x - Math.floor(x);
}

export function BackgroundEffects() {
  const reducedMotion = usePrefersReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glowX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const glowY = useSpring(mouseY, { stiffness: 40, damping: 20 });
  const [mounted, setMounted] = useState(false);

  const stars = useMemo(
    () =>
      Array.from({ length: STAR_COUNT }, (_, i) => ({
        id: i,
        left: `${seeded(i + 1) * 100}%`,
        top: `${seeded(i + 2) * 100}%`,
        size: 1 + seeded(i + 3) * 2,
        delay: seeded(i + 4) * 4,
        duration: 2.5 + seeded(i + 5) * 3,
      })),
    []
  );

  const particles = useMemo(
    () =>
      Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
        id: i,
        left: `${seeded(i + 20) * 100}%`,
        top: `${seeded(i + 30) * 100}%`,
        size: 3 + seeded(i + 40) * 5,
        delay: seeded(i + 50) * 6,
        duration: 10 + seeded(i + 60) * 10,
      })),
    []
  );

  useEffect(() => {
    setMounted(true);
    if (reducedMotion) return;

    const onMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY, reducedMotion]);

  if (!mounted) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(28,28,36,0.9),#070709_55%)]" />
      <div className="absolute -left-24 top-1/4 h-[36rem] w-[36rem] rounded-full bg-gold/10 blur-[120px]" />
      <div className="absolute -right-20 bottom-0 h-[30rem] w-[30rem] rounded-full bg-blush/10 blur-[110px]" />
      <div className="absolute left-1/3 top-1/2 h-[22rem] w-[22rem] -translate-y-1/2 rounded-full bg-beige/5 blur-[90px]" />

      {!reducedMotion ? (
        <motion.div
          className="absolute h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl"
          style={{ left: glowX, top: glowY }}
        />
      ) : null}

      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full bg-warm-white/80"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animation: reducedMotion
              ? undefined
              : `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
            opacity: 0.35 + seeded(star.id + 7) * 0.45,
          }}
        />
      ))}

      {!reducedMotion
        ? particles.map((particle) => (
            <span
              key={particle.id}
              className="absolute rounded-full bg-gold/30 blur-[1px]"
              style={{
                left: particle.left,
                top: particle.top,
                width: particle.size,
                height: particle.size,
                animation: `floatParticle ${particle.duration}s ease-in-out ${particle.delay}s infinite`,
              }}
            />
          ))
        : null}
    </div>
  );
}
