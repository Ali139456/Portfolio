"use client";

import { useRef } from "react";
import { MOBILE_MOTION, ScrollTrigger, gsap, useIsoLayoutEffect } from "@/lib/motion";

/**
 * Lime capability ticker. On phones it sits tilted like a strip of tape, and reacts to the
 * scroll: it skews with scroll speed and the marquee speeds up, running backwards when
 * scrolling up, then eases back to its idle pace.
 */
export default function Ticker({ items, speed = "35s" }: { items: string[]; speed?: string }) {
  const band = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const el = band.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOBILE_MOTION, () => {
      gsap.set(el, { rotation: -3, scale: 1.08 });
      const anims = el.querySelector(".marquee")?.getAnimations() ?? [];
      const skewTo = gsap.quickTo(el, "skewX", { duration: 0.5, ease: "power3.out" });
      const state = { rate: 1, target: 1 };

      const st = ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = self.getVelocity();
          skewTo(gsap.utils.clamp(-10, 10, v / -180));
          state.target = self.direction * (1 + Math.min(Math.abs(v) / 350, 5));
        },
      });

      const tick = () => {
        state.rate += (state.target - state.rate) * 0.12;
        // idle pace keeps the last direction
        state.target += (Math.sign(state.target || 1) - state.target) * 0.04;
        anims.forEach((a) => (a.playbackRate = state.rate));
        if (Math.abs(state.target) < 1.02) skewTo(0);
      };
      gsap.ticker.add(tick);

      return () => {
        st.kill();
        gsap.ticker.remove(tick);
        anims.forEach((a) => (a.playbackRate = 1));
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div aria-hidden className="relative z-10 overflow-x-clip max-md:my-6">
      <div ref={band} className="border-y border-line bg-lime py-4 text-ink will-change-transform">
        <div className="marquee" style={{ ["--speed" as string]: speed }}>
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {items.map((t) => (
                <span
                  key={t + k}
                  className="flex items-center whitespace-nowrap px-6 font-display text-2xl font-medium tracking-[-0.03em] md:text-3xl"
                >
                  {t}
                  <span className="ml-12 text-xl">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
