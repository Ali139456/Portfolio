"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Database, LayoutTemplate, Server, ShoppingBag, Wrench, type LucideIcon } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import { stack } from "@/data/site";
import { EASE } from "@/lib/motion";

const icons: Record<string, LucideIcon> = {
  frontend: LayoutTemplate,
  backend: Server,
  database: Database,
  commerce: ShoppingBag,
  tools: Wrench,
  ai: Bot,
};

const allItems = stack.flatMap((g) => g.items);

export default function TechStack() {
  const [active, setActive] = useState(0);
  const group = stack[active];

  return (
    <section id="skills" className="relative overflow-hidden border-t border-line py-28 md:py-40" aria-label="Skills and tools">
      <div aria-hidden className="grid-lines mask-radial pointer-events-none absolute inset-0 opacity-70" />

      <div className="wrap relative">
        <SectionHead
          index="04"
          label="Skills"
          title={["Tools behind", "the *experience.*"]}
          aside="A focused toolkit I use in production every day — chosen for speed, reliability and a great developer experience."
        />

        <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-12 lg:gap-12">
          {/* Category selector */}
          <div
            role="tablist"
            aria-label="Technology categories"
            className="-mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:none] lg:mx-0 lg:col-span-4 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-line lg:px-0 lg:pb-0"
          >
            {stack.map((g, i) => {
              const Icon = icons[g.id];
              const on = i === active;
              return (
                <button
                  key={g.id}
                  role="tab"
                  type="button"
                  id={`tab-${g.id}`}
                  aria-selected={on}
                  aria-controls="stack-panel"
                  onClick={() => setActive(i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  className={`group relative flex shrink-0 items-center gap-4 rounded-full border px-4 py-2.5 text-left transition-colors duration-300 lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:px-0 lg:py-6 ${
                    on ? "border-lime bg-lime text-ink lg:bg-transparent lg:text-bone" : "border-line text-mute hover:text-bone"
                  }`}
                >
                  <span className="hidden font-mono text-[11px] text-lime lg:block">0{i + 1}</span>
                  <Icon size={18} aria-hidden className={`shrink-0 ${on ? "lg:text-lime" : ""}`} />
                  <span className="flex flex-col">
                    <span className="whitespace-nowrap text-[14px] font-medium lg:font-display lg:text-[clamp(1.4rem,2.2vw,2rem)] lg:tracking-[-0.03em]">
                      {g.label}
                    </span>
                    <span className="hidden text-[13px] text-mute lg:block">{g.note}</span>
                  </span>
                  <span className="ml-auto hidden font-mono text-[11px] text-mute-2 lg:block">
                    {String(g.items.length).padStart(2, "0")}
                  </span>
                  {on && (
                    <motion.span
                      layoutId="stack-indicator"
                      aria-hidden
                      className="absolute -bottom-px left-0 hidden h-px w-full bg-lime lg:block"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div
            id="stack-panel"
            role="tabpanel"
            aria-labelledby={`tab-${group.id}`}
            className="min-h-[360px] lg:col-span-8"
          >
            <AnimatePresence mode="wait">
              <motion.ul
                key={group.id}
                className="grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-3"
                initial="hidden"
                animate="show"
                exit="hidden"
                variants={{ show: { transition: { staggerChildren: 0.05 } }, hidden: {} }}
              >
                {group.items.map((item, i) => (
                  <motion.li
                    key={item}
                    variants={{
                      hidden: { opacity: 0, y: 18 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
                    }}
                    className="group relative flex aspect-[4/3] flex-col justify-between overflow-hidden bg-ink p-5 md:p-6"
                  >
                    <span
                      aria-hidden
                      className="absolute inset-0 origin-bottom scale-y-0 bg-lime transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-y-100"
                    />
                    <span className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-mute-2 transition-colors duration-500 group-hover:text-ink/60">
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      <span>{group.label}</span>
                    </span>
                    <span className="relative font-display text-[clamp(1.25rem,2.4vw,2.1rem)] font-medium leading-[1.05] tracking-[-0.035em] text-bone transition-colors duration-500 group-hover:text-ink">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* full toolkit ticker */}
      <div aria-hidden className="relative mt-24 border-y border-line py-6 md:mt-32">
        <div className="marquee" style={{ ["--speed" as string]: "60s" }}>
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {allItems.map((t) => (
                <span key={t + k} className="flex items-center whitespace-nowrap px-6 font-display text-[clamp(1.75rem,3.5vw,3rem)] tracking-[-0.03em] text-mute-2">
                  {t}
                  <span className="ml-12 size-2 rotate-45 bg-lime" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
