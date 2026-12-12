"use client";

import { useRef, type ReactNode } from "react";
import { MOBILE_MOTION, gsap, useIsoLayoutEffect } from "@/lib/motion";

/**
 * Phones only: the lines of a big heading glide in from alternating sides, tied to scroll,
 * and settle as the heading reaches the upper half of the screen. Works with SplitText
 * (its word reveal still plays inside each line). Never hides the text, so a fast flick
 * always lands on readable content.
 */
export default function DriftLines({ children, distance = 22 }: { children: ReactNode; distance?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOBILE_MOTION, () => {
      // SplitText renders one block-level <span> per visual line
      const lines = el.querySelectorAll<HTMLElement>(":scope > * > span");
      lines.forEach((line, i) => {
        gsap.fromTo(
          line,
          { xPercent: i % 2 ? distance : -distance },
          {
            xPercent: 0,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "top 45%", scrub: 0.5 },
          },
        );
      });
    });
    return () => mm.revert();
  }, [distance]);

  return <div ref={ref}>{children}</div>;
}
