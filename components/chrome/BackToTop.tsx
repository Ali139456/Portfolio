"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUp } from "lucide-react";

/** Floating back-to-top button with a scroll-progress ring. */
export default function BackToTop() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const opacity = useTransform(scrollYProgress, [0.06, 0.12], [0, 1]);
  const pointerEvents = useTransform(opacity, (o) => (o > 0.5 ? "auto" : "none"));

  return (
    <motion.button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0 })}
      style={{ opacity, pointerEvents }}
      className="group fixed bottom-5 right-5 z-[80] grid size-14 place-items-center rounded-full bg-graphite/90 text-bone md:bottom-8 md:right-8"
    >
      <svg viewBox="0 0 56 56" className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx="28" cy="28" r="26" fill="none" stroke="var(--color-line-2)" strokeWidth="1.5" />
        <motion.circle
          cx="28"
          cy="28"
          r="26"
          fill="none"
          stroke="var(--color-lime)"
          strokeWidth="1.5"
          strokeLinecap="round"
          style={{ pathLength: progress }}
        />
      </svg>
      <ArrowUp size={18} className="transition-transform duration-500 group-hover:-translate-y-1" aria-hidden />
    </motion.button>
  );
}
