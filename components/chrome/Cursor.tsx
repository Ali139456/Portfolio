"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMediaQuery } from "@/lib/motion";

/**
 * Desktop-only cursor: a lime dot with a trailing ring.
 * Elements with data-cursor="label text" expand it into a labelled disc;
 * data-cursor="hide" hides it (e.g. over magnetic buttons).
 */
export default function Cursor() {
  const enabled = useMediaQuery("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 });
  const [label, setLabel] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const html = document.documentElement;
    html.classList.add("has-cursor");

    // position: motion values only, no React renders
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    // state: recomputed only when the hovered element changes (setState bails out on equal values)
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor], a, button, input, textarea");
      const attr = t?.getAttribute("data-cursor") ?? null;
      setHidden(attr === "hide");
      setLabel(attr && attr !== "hide" ? attr : null);
      setHover(!!t && !attr);
    };
    const leave = () => {
      x.set(-100);
      y.set(-100);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      html.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = label ? 104 : hover ? 54 : 34;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[150]">
      <motion.div
        className="absolute left-0 top-0 grid place-items-center rounded-full border"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: size,
          height: size,
          opacity: hidden ? 0 : 1,
          backgroundColor: label ? "rgba(184,255,69,1)" : "rgba(184,255,69,0)",
          borderColor: label ? "rgba(184,255,69,1)" : "rgba(241,242,236,0.35)",
        }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        {label && (
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-ink">{label}</span>
        )}
      </motion.div>
      <motion.div
        className="absolute left-0 top-0 size-1.5 rounded-full bg-lime"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: hidden || label ? 0 : 1 }}
      />
    </div>
  );
}
