"use client";

import Image from "next/image";
import { useRef } from "react";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import ScrubText from "@/components/ui/ScrubText";
import { gsap, useIsoLayoutEffect } from "@/lib/motion";

const pillars = [
  {
    k: "Philosophy",
    v: "Clarity over complexity. Every screen should explain itself, every interaction should feel intentional, and every line of code should be easy for the next developer to read.",
  },
  {
    k: "Approach",
    v: "Start with the data and the user flow, prototype fast, then refine. Typed code, reusable components, performance budgets and secure defaults from day one — not as a final pass.",
  },
  {
    k: "Interests",
    v: "Motion design, WebGL and AI-assisted interfaces — where engineering meets craft. Next on the list: mobile apps with React Native and Expo.",
  },
];

export default function About() {
  const photo = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    if (!photo.current || !img.current) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        photo.current,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.5,
          ease: "expo.out",
          scrollTrigger: { trigger: photo.current, start: "top 85%", once: true },
        },
      );
      gsap.fromTo(img.current, { scale: 1.25 }, {
        scale: 1,
        duration: 1.8,
        ease: "expo.out",
        scrollTrigger: { trigger: photo.current, start: "top 85%", once: true },
      });
      gsap.fromTo(
        photo.current,
        { yPercent: 6 },
        {
          yPercent: -6,
          ease: "none",
          scrollTrigger: { trigger: photo.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="about" className="relative border-t border-line py-28 md:py-40" aria-label="About">
      <div className="wrap">
        <SectionHead index="02" label="About" title={["More than just", "writing *code.*"]} />

        <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[480px] lg:sticky lg:top-28">
              <div ref={photo} className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-graphite">
                <div ref={img} className="absolute inset-0">
                  <Image
                    src="/images/profile-ali.png"
                    alt="Portrait of Muhammad Ali Shibli"
                    fill
                    sizes="(max-width: 1024px) 90vw, 480px"
                    className="object-cover object-top grayscale-[35%] contrast-[1.05]"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 font-mono text-[10px] uppercase tracking-[0.18em]">
                  <span className="text-bone">Muhammad Ali Shibli</span>
                  <span className="text-lime">Rawalpindi, PK</span>
                </div>
              </div>
              <div aria-hidden className="absolute -left-3 -top-3 size-6 border-l border-t border-lime" />
              <div aria-hidden className="absolute -bottom-3 -right-3 size-6 border-b border-r border-lime" />
            </div>
          </div>

          <div className="lg:col-span-7 lg:pt-4">
            <Reveal>
              <p className="display text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.08] tracking-[-0.03em] text-bone">
                I&apos;m a Full-Stack Developer with a <span className="text-lime">cybersecurity foundation</span>. I
                enjoy turning complex ideas into elegant, functional digital products.
              </p>
            </Reveal>

            <ScrubText
              className="mt-10 text-[clamp(1.15rem,1.6vw,1.45rem)] leading-[1.6] text-bone"
              text="From MERN and Next.js applications to Shopify and WIX Studio storefronts, I care about the whole journey — the data model, the API contract, the interface and the way it moves. A background in OSINT and security research means I build with validation, safer defaults and fewer surprises in production."
            />

            <dl className="mt-16 grid gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-3">
              {pillars.map((p, i) => (
                <Reveal key={p.k} delay={i * 0.08} className="bg-ink p-6 md:p-7">
                  <dt className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-lime">0{i + 1}</span>
                    <span className="eyebrow text-bone">{p.k}</span>
                  </dt>
                  <dd className="mt-5 text-[15px] leading-relaxed text-mute">{p.v}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
