"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import SplitText from "@/components/ui/SplitText";
import Button from "@/components/ui/Button";
import StaticOrb from "./StaticOrb";
import { EASE, MOBILE_MOTION, gsap, useIsoLayoutEffect, useLoaded, useMediaQuery, useWebGL } from "@/lib/motion";
import { site } from "@/data/site";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

function LocalTime() {
  const [time, setTime] = useState<string>("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: site.timezone,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time}</span>;
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const loaded = useLoaded();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const webgl = useWebGL();
  const use3D = desktop && !reduced && webgl;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  // phones: cinematic exit. Headline lines split apart sideways and the orb pushes in
  // and turns as the hero scrolls away (the whole block also lifts and fades, above).
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOBILE_MOTION, () => {
      const st = { trigger: el, start: "top top", end: "bottom top", scrub: 0.4 };
      el.querySelectorAll<HTMLElement>("h1 > span").forEach((line, i) => {
        gsap.to(line, { xPercent: [-16, 14, -10][i] ?? 0, ease: "none", scrollTrigger: st });
      });
      gsap.to(el.querySelector("[data-orb]"), { scale: 1.45, rotation: 35, ease: "none", scrollTrigger: st });
    });
    return () => mm.revert();
  }, []);

  // floating UI parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 20 });
  const py = useSpring(my, { stiffness: 60, damping: 20 });
  const px2 = useTransform(px, (v) => v * -1.6);

  const appear = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section
      id="home"
      ref={ref}
      onPointerMove={(e) => {
        if (!use3D) return;
        mx.set((e.clientX / window.innerWidth - 0.5) * 24);
        my.set((e.clientY / window.innerHeight - 0.5) * 24);
      }}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-[72px]"
    >
      {/* Backdrop: hairline grid + lime light */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-lines mask-radial absolute inset-0" />
        <div className="absolute right-[-10%] top-[8%] size-[70vmax] rounded-full bg-[radial-gradient(circle,rgba(184,255,69,0.13),transparent_62%)] lg:right-[-6%]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>

      {/* 3D sculpture, or a static stand-in */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -z-[5] lg:inset-y-0 lg:right-0 lg:w-[58%] max-lg:right-[-28%] max-lg:top-[11%] max-lg:size-[min(105vw,620px)] max-sm:right-[-38%]"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={loaded ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
      >
        {use3D ? (
          // mount WebGL only after the intro so shader compile doesn't stall the first frames
          loaded ? <HeroScene /> : null
        ) : (
          <div data-orb className="h-full w-full">
            <StaticOrb className="h-full w-full opacity-90 lg:mx-auto lg:mt-[10vh] lg:h-[78vh] lg:w-auto" />
          </div>
        )}
      </motion.div>

      {/* Floating interface fragments (desktop) */}
      {use3D && (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-[4] hidden lg:block">
          <motion.div
            style={{ x: px, y: py }}
            {...appear(1.1)}
            className="absolute right-[6%] top-[22%] w-[250px] rounded-xl border border-line bg-graphite/70 p-4 font-mono text-[11px] leading-relaxed text-mute"
          >
            <div className="mb-3 flex gap-1.5">
              <span className="size-2 rounded-full bg-line-2" />
              <span className="size-2 rounded-full bg-line-2" />
              <span className="size-2 rounded-full bg-lime" />
            </div>
            <p>
              <span className="text-lime">$</span> next build
            </p>
            <p className="text-bone/80">✓ Compiled successfully</p>
            <p className="text-bone/80">✓ Generating static pages</p>
            <p>
              <span className="text-lime">→</span> ready to ship
            </p>
          </motion.div>
          <motion.div
            style={{ x: px2, y: py }}
            {...appear(1.4)}
            className="absolute bottom-[34%] right-[5%] font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-mute-2"
          >
            33.60° N
            <br />
            73.04° E
          </motion.div>
        </div>
      )}

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="wrap flex flex-1 flex-col">
        {/* Top meta row */}
        <motion.div
          {...appear(0.05)}
          className="flex items-center justify-between gap-4 pt-8 md:pt-12"
        >
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-lime" aria-hidden />
            Independent developer / Creative engineer
          </p>
          <p className="eyebrow hidden md:block">( Portfolio — {new Date().getFullYear()} )</p>
        </motion.div>

        {/* Headline */}
        <div className="flex flex-1 flex-col justify-center py-10 md:py-14">
          <SplitText
            as="h1"
            play={loaded}
            delay={0.1}
            stagger={0.07}
            lines={["Building *Digital*", "Experiences That", "Move *Beyond* *Code.*"]}
            className="display max-w-[15ch] text-[clamp(2.9rem,9.4vw,10.25rem)] text-bone"
          />
        </div>

        {/* Bottom row */}
        <div className="grid gap-10 border-t border-line pb-10 pt-8 md:pb-12 lg:grid-cols-12 lg:items-end">
          <motion.p
            {...appear(0.55)}
            className="max-w-xl text-[17px] leading-relaxed text-mute md:text-lg lg:col-span-5"
          >
            I&apos;m <span className="text-bone">Muhammad Ali Shibli</span> — a Full-Stack Developer crafting
            modern digital products, intelligent web applications, and premium e-commerce experiences.
          </motion.p>

          <motion.div {...appear(0.65)} className="flex flex-wrap gap-3 lg:col-span-4">
            <Button href="#work">Explore My Work</Button>
            <Button href="#contact" variant="ghost">
              Let&apos;s Talk
            </Button>
          </motion.div>

          <motion.dl
            {...appear(0.75)}
            className="grid grid-cols-2 gap-x-6 gap-y-4 font-mono text-[11px] uppercase tracking-[0.14em] lg:col-span-3 lg:justify-self-end"
          >
            <div>
              <dt className="text-mute-2">Location</dt>
              <dd className="mt-1 text-bone">Pakistan</dd>
            </div>
            <div>
              <dt className="text-mute-2">Local time</dt>
              <dd className="mt-1 text-bone">
                <LocalTime /> PKT
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="sr-only">Availability</dt>
              <dd className="flex items-center gap-2.5 text-lime">
                <span className="pulse-dot" aria-hidden />
                Available for new projects
              </dd>
            </div>
          </motion.dl>
        </div>
      </motion.div>
    </section>
  );
}
