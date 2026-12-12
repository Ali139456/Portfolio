import { ArrowUpRight } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import { services } from "@/data/site";

export default function Services() {
  return (
    <section id="services" className="relative border-t border-line py-28 md:py-40" aria-label="Services">
      <div className="wrap">
        <SectionHead
          index="05"
          label="Services"
          title={["What I can", "build *for you.*"]}
          aside="From a first prototype to a production platform — engagements shaped around what your product actually needs."
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-[14px] border border-line bg-line md:mt-24 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08} className="bg-ink">
              <a
                href="#contact"
                className="group relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden p-7 md:p-9"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-lime transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-100"
                />
                <span
                  aria-hidden
                  data-m-parallax="35"
                  className="pointer-events-none absolute -bottom-10 -right-4 font-display text-[11rem] font-medium leading-none tracking-[-0.06em] text-graphite-2 transition-all duration-700 ease-[var(--ease-expo)] group-hover:-translate-y-3 group-hover:text-lime/10"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="relative flex items-start justify-between gap-6">
                  <span className="font-mono text-[11px] text-lime">{String(i + 1).padStart(2, "0")}</span>
                  <span className="grid size-10 place-items-center rounded-full border border-line-2 text-mute transition-all duration-500 group-hover:rotate-45 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                    <ArrowUpRight size={18} aria-hidden />
                  </span>
                </div>

                <div className="relative mt-16">
                  <h3 className="font-display text-[clamp(1.6rem,2.3vw,2.15rem)] font-medium leading-[1.05] tracking-[-0.035em] text-bone transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-1">
                    {s.title}
                  </h3>
                  <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-mute">{s.body}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-line-2 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-mute"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
