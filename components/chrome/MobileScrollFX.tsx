"use client";

import { useRef } from "react";
import { MOBILE_MOTION, gsap, useIsoLayoutEffect } from "@/lib/motion";

/**
 * Page-wide phone cinematics driven by data attributes, so server components can opt in
 * without becoming client components:
 *  - a hairline lime progress bar along the top edge that tracks the whole page
 *  - [data-m-parallax="<yPercent>"]: element drifts by that amount while it crosses the screen
 */
export default function MobileScrollFX() {
  const bar = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOBILE_MOTION, () => {
      gsap.fromTo(
        bar.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.3 },
        },
      );

      gsap.utils.toArray<HTMLElement>("[data-m-parallax]").forEach((el) => {
        const amount = parseFloat(el.dataset.mParallax || "30");
        gsap.fromTo(
          el,
          { yPercent: amount },
          {
            yPercent: -amount,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div
      ref={bar}
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-lime md:hidden"
    />
  );
}
