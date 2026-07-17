"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const links = [
  { href: "#story", label: "Story" },
  { href: "#memories", label: "Memories" },
  { href: "#gallery", label: "Gallery" },
  { href: "#dates", label: "Dates" },
  { href: "#letter", label: "Letter" },
  { href: "#quotes", label: "Quotes" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.6, duration: 0.7 }}
      className="fixed inset-x-0 top-0 z-50 section-padding pt-4"
    >
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-3 transition-all duration-500 md:px-6",
          scrolled || open
            ? "glass glow-ring shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
            : "bg-transparent"
        )}
      >
        <a
          href="#top"
          className="font-serif text-xl tracking-wide text-warm-white transition hover:text-gold-soft"
          data-cursor="hover"
        >
          {siteConfig.brand}
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-sm text-beige/75 transition hover:bg-white/5 hover:text-warm-white"
              data-cursor="hover"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-warm-white md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open ? (
        <div className="glass mt-3 rounded-3xl p-4 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-base text-warm-white/90 transition hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </motion.header>
  );
}
