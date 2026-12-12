"use client";

import ScrollPreview from "./ScrollPreview";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { MOBILE_MOTION, ScrollTrigger, gsap, useIsoLayoutEffect } from "@/lib/motion";
import type { WorkItem } from "@/data/work";

/** Sticky offset under the nav, and the extra step each stacked card adds. */
const STACK = {
  mobile: { top: 80, step: 10 },
  desktop: { top: 92, step: 16 },
};

/**
 * Sticky stacking cards: each card pins under the nav and the next one slides over it,
 * while the covered card scales back and dims. Works on every screen size; on phones a
 * card taller than the screen pins lower (its top can sit above the fold) so its bottom
 * edge is always reachable while it is stuck.
 */
export default function WorkStack({ items, total }: { items: WorkItem[]; total: number }) {
  const root = useRef<HTMLDivElement>(null);

  // per-card sticky top, recomputed when the viewport or a card changes size
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const wraps = Array.from(el.querySelectorAll<HTMLElement>("[data-wrap]"));
    const place = () => {
      const mobile = window.innerWidth < 768;
      const { top, step } = mobile ? STACK.mobile : STACK.desktop;
      wraps.forEach((wrap, i) => {
        const card = wrap.querySelector<HTMLElement>("[data-card]");
        let t = top + i * step;
        if (mobile && card) t = Math.min(t, window.innerHeight - card.offsetHeight - 12);
        wrap.style.top = `${Math.round(t)}px`;
      });
      ScrollTrigger.refresh();
    };
    place();
    const ro = new ResizeObserver(place);
    wraps.forEach((w) => ro.observe(w));
    window.addEventListener("resize", place);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", place);
    };
  }, [items.length]);

  useIsoLayoutEffect(() => {
    if (!root.current) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const wraps = gsap.utils.toArray<HTMLElement>("[data-wrap]", root.current);
      wraps.forEach((wrap, i) => {
        const next = wraps[i + 1];
        if (!next) return;
        const card = wrap.querySelector<HTMLElement>("[data-card]");
        const dim = wrap.querySelector<HTMLElement>("[data-dim]");
        const depth = wraps.length - 1 - i;
        const st = { trigger: next, start: "top bottom", end: "top 30%", scrub: true };
        gsap.to(card, { scale: 1 - Math.min(depth, 4) * 0.03, ease: "none", scrollTrigger: st });
        gsap.to(dim, { opacity: 0.6, ease: "none", scrollTrigger: st });
      });
    });
    // phones: the preview frame opens like a shutter and the screenshot settles from a zoom
    mm.add(MOBILE_MOTION, () => {
      gsap.utils.toArray<HTMLElement>("[data-frame]", root.current).forEach((frame) => {
        const st = { trigger: frame, start: "top bottom", end: "top 55%", scrub: 0.4 };
        gsap.fromTo(
          frame,
          { clipPath: "inset(14% 8% 14% 8% round 14px)" },
          { clipPath: "inset(0% 0% 0% 0% round 14px)", ease: "none", scrollTrigger: st },
        );
        gsap.fromTo(frame.querySelector("[data-zoom]"), { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: st });
      });
    });
    return () => mm.revert();
  }, [items.length]);

  return (
    <div ref={root} className="relative">
      {items.map((p, i) => (
        <div
          key={p.number}
          data-wrap
          className={`sticky ${i < items.length - 1 ? "pb-[8vh] md:pb-[10vh]" : ""}`}
          style={{ top: `calc(92px + ${i * 16}px)` }}
        >
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            data-card
            data-cursor="Explore"
            aria-label={`${p.name} — ${p.category} (opens in a new tab)`}
            className="group relative block origin-top overflow-hidden rounded-[22px] border border-line bg-graphite will-change-transform"
          >
            {/* accent light */}
            <span
              aria-hidden
              className="pointer-events-none absolute -right-[20%] -top-[40%] size-[80%] rounded-full opacity-25 transition-opacity duration-700 group-hover:opacity-45"
              style={{ background: `radial-gradient(circle, ${p.accent} 0%, transparent 62%)` }}
            />

            <div className="relative grid gap-8 p-5 sm:p-7 md:h-[min(74vh,660px)] md:grid-cols-12 md:gap-10 md:p-10">
              {/* copy */}
              <div className="flex flex-col justify-between gap-8 md:col-span-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-mute">
                    <span className="text-lime">{p.number}</span> / {String(total).padStart(2, "0")}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-line-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-bone/80">
                    <span className="size-1.5 rounded-full" style={{ background: p.accent }} />
                    {p.category}
                  </span>
                </div>

                <div>
                  <h3 className="display text-[clamp(2.6rem,5.6vw,5.5rem)] text-bone">{p.name}</h3>
                  <p className="mt-5 max-w-md text-[15px] leading-relaxed text-mute md:text-base">{p.description}</p>
                </div>

                <div className="space-y-6">
                  <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                    {p.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-line-2 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-mute"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  <span className="inline-flex h-12 items-center gap-3 rounded-full bg-bone pl-6 pr-1.5 text-[14px] font-medium text-ink transition-colors duration-500 group-hover:bg-lime">
                    Explore project
                    <span className="grid size-9 place-items-center rounded-full bg-ink text-lime transition-transform duration-500 ease-[var(--ease-expo)] group-hover:rotate-45">
                      <ArrowUpRight size={16} aria-hidden />
                    </span>
                  </span>
                </div>
              </div>

              {/* preview in a browser frame */}
              <div
                data-frame
                className="flex min-h-0 flex-col overflow-hidden rounded-[14px] border border-line-2 bg-ink md:col-span-7"
              >
                <div className="flex shrink-0 items-center gap-3 border-b border-line px-4 py-2.5">
                  <span className="flex gap-1.5" aria-hidden>
                    <span className="size-2 rounded-full bg-line-2" />
                    <span className="size-2 rounded-full bg-line-2" />
                    <span className="size-2 rounded-full transition-colors duration-500 group-hover:bg-lime bg-line-2" />
                  </span>
                  <span className="truncate font-mono text-[10px] text-mute-2">
                    showcase-studio-jet.vercel.app/{p.url.split("/").slice(-2, -1)[0]}
                  </span>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:flex-1">
                  <div data-zoom className="absolute inset-0 origin-top">
                    <ScrollPreview src={p.preview} poster={p.image} alt={`${p.name} ${p.category} — full page preview`} />
                  </div>
                </div>
              </div>
            </div>

            <span data-dim aria-hidden className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
          </a>
        </div>
      ))}
    </div>
  );
}
