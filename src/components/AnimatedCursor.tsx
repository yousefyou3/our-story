"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function AnimatedCursor() {
  const isFinePointer = useMediaQuery("(pointer: fine)");
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 380, damping: 28 });
  const springY = useSpring(y, { stiffness: 380, damping: 28 });

  useEffect(() => {
    if (!isFinePointer) {
      document.body.classList.add("touch-device");
      return;
    }

    document.body.classList.remove("touch-device");

    const move = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
    };

    const over = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const interactive = target?.closest("a, button, [data-cursor='hover'], input, textarea");
      setHovering(Boolean(interactive));
    };

    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    window.addEventListener("mouseleave", leave);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mouseleave", leave);
    };
  }, [isFinePointer, x, y]);

  if (!isFinePointer) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[70] mix-blend-difference"
        style={{
          x: springX,
          y: springY,
          opacity: visible ? 1 : 0,
        }}
      >
        <div
          className="rounded-full border border-warm-white/80 bg-warm-white/10 transition-all duration-300"
          style={{
            width: hovering ? 44 : 16,
            height: hovering ? 44 : 16,
            transform: "translate(-50%, -50%)",
          }}
        />
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[70] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold"
        style={{ x, y, opacity: visible ? 1 : 0 }}
      />
    </>
  );
}
