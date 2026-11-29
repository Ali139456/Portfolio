"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { markLoaded } from "@/lib/motion";

const KEY = "mas-loaded";

/** Short counter intro shown once per browser session. */
export default function Preloader() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {}
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (seen || reduced) {
      // returning visitors are already hidden by the inline script in layout
      const id = requestAnimationFrame(() => {
        setShow(false);
        markLoaded();
      });
      return () => cancelAnimationFrame(id);
    }

    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    const duration = 1400;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          setShow(false);
          document.documentElement.style.overflow = "";
          try {
            sessionStorage.setItem(KEY, "1");
          } catch {}
        }, 220);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={markLoaded}>
      {show && (
        <motion.div
          key="loader"
          data-preloader
          aria-hidden
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-ink p-[var(--gutter)]"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
            <span>MAS / Portfolio</span>
            <span>Rawalpindi, PK</span>
          </div>
          <div className="flex items-end justify-between gap-6">
            <p className="display max-w-[12ch] text-[clamp(1.75rem,4vw,3.25rem)] text-bone">
              Building digital experiences<span className="text-lime">.</span>
            </p>
            <span className="display text-[clamp(5rem,18vw,16rem)] tabular-nums text-lime">
              {count.toString().padStart(3, "0")}
            </span>
          </div>
          <div className="h-px w-full bg-line">
            <div className="h-px bg-lime" style={{ width: `${count}%` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
