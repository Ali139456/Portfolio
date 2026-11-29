"use client";

import { useRef } from "react";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import { experience } from "@/data/site";
import { motion } from "framer-motion";
import { EASE, gsap, useIsoLayoutEffect } from "@/lib/motion";

export default function Experience() {
  const track = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    if (!track.current || !line.current) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: track.current, start: "top 70%", end: "bottom 60%", scrub: 0.6 },
        },
      );
      track.current!.querySelectorAll<HTMLElement>("[data-node]").forEach((node) => {
        gsap.fromTo(
          node,
          { scale: 0.4, backgroundColor: "#232824" },
          {
            scale: 1,
            backgroundColor: "#b8ff45",
            duration: 0.6,
            ease: "back.out(2)",
            scrollTrigger: { trigger: node, start: "top 65%", toggleActions: "play none none reverse" },
          },
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="experience" className="relative border-t border-line py-28 md:py-40" aria-label="Experience">
      <div className="wrap">
        <SectionHead
          index="03"
          label="Experience"
          title={["Where I've", "*built* & shipped."]}
          aside="Product engineering grounded in research and security — shipping fast without cutting corners."
        />

        <div ref={track} className="relative mt-16 md:mt-24">
          {/* rail */}
          <div aria-hidden className="absolute bottom-0 left-[7px] top-0 w-px bg-line md:left-[calc(25%+7px)]">
            <div ref={line} className="h-full w-full origin-top bg-lime" />
          </div>

          <ol className="space-y-20 md:space-y-28">
            {experience.map((job) => (
              <li key={job.company + job.start} className="relative grid gap-6 pl-10 md:grid-cols-4 md:gap-0 md:pl-0">
                {/* year column */}
                <div className="md:pr-12">
                  <Reveal>
                    <p
                      aria-hidden
                      className="display text-[clamp(3.5rem,8vw,7.5rem)] leading-none text-stroke md:text-right"
                    >
                      {job.start}
                    </p>
                    <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-mute md:text-right">
                      {job.period}
                    </p>
                  </Reveal>
                </div>

                <span
                  data-node
                  aria-hidden
                  className="absolute left-0 top-3 size-[15px] rounded-full border-[3px] border-ink bg-lime ring-1 ring-line-2 md:left-[calc(25%)]"
                />

                <div className="md:col-span-3 md:pl-16">
                  <Reveal delay={0.1}>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="display text-[clamp(1.9rem,3.4vw,3.25rem)] text-bone">{job.role}</h3>
                      {job.current && (
                        <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-lime">
                          <span className="pulse-dot !size-1.5" aria-hidden /> Current
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-lg text-lime">{job.company}</p>
                    <p className="mt-6 max-w-2xl leading-relaxed text-mute">{job.summary}</p>
                  </Reveal>

                  <ul className="mt-8 grid gap-x-10 border-t border-line sm:grid-cols-2">
                    {job.points.map((pt, i) => (
                      <motion.li
                        key={pt}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                        transition={{ duration: 0.8, ease: EASE, delay: 0.05 * i }}
                        className="flex items-baseline gap-4 border-b border-line py-4 text-[15px] text-bone/90"
                      >
                        <span className="font-mono text-[10px] text-mute-2">{String(i + 1).padStart(2, "0")}</span>
                        {pt}
                      </motion.li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Focus areas">
                    {job.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-line-2 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-mute"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
