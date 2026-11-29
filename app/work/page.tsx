import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";
import WorkStack from "@/components/work/WorkStack";
import { work } from "@/data/work";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Eight interface concepts by Muhammad Ali Shibli: SaaS and fintech dashboards, e-commerce stores, an AI SaaS landing page, real estate, fashion and fitness sites.",
  alternates: { canonical: "/work" },
  openGraph: { url: "/work", title: "Work | Muhammad Ali Shibli" },
};

export default function WorkPage() {
  const categories = work.map((w) => w.category);

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44">
        <div aria-hidden className="grid-lines mask-radial pointer-events-none absolute inset-0 opacity-70" />
        <div className="wrap relative">
          <Reveal>
            <Link
              href="/#work"
              className="group mb-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-mute transition-colors hover:text-lime"
            >
              <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" aria-hidden />
              Back home
            </Link>
          </Reveal>

          <SplitText
            as="h1"
            lines={["All *Work.*"]}
            className="display text-[clamp(3.5rem,14vw,14rem)] text-bone"
          />

          <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-12">
            <Reveal className="md:col-span-5">
              <p className="text-xl text-bone md:text-2xl">Built with purpose. Designed to perform.</p>
              <p className="mt-3 text-mute">
                {work.length} concepts from Showcase Studio, each with its own typography, palette and motion system.
                Every card opens the live, interactive project.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
              <ul className="flex flex-wrap gap-2" aria-label="Categories">
                {categories.map((c, i) => (
                  <li
                    key={c}
                    className="rounded-full border border-line-2 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-mute"
                  >
                    <span className="text-lime">0{i + 1}</span> {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-label="Projects" className="pb-28 md:pb-40">
        <div className="wrap">
          <WorkStack items={work} total={work.length} />

          <Reveal className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-line pt-10 md:flex-row md:items-center">
            <p className="max-w-lg text-mute">Like what you see? Let&apos;s build something like this for your product.</p>
            <Link
              href="/#contact"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-lime pl-7 pr-2 text-[15px] font-medium text-ink"
            >
              Start a project
              <span className="grid size-10 place-items-center rounded-full bg-ink text-lime transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight size={18} aria-hidden />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
