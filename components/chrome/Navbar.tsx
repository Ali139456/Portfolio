"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { EASE } from "@/lib/motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === "/";
  const base = onHome ? "" : "/";
  const current = onHome ? active : "work";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled && !open
            ? "border-b border-line/80 bg-ink/85 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <nav className="wrap flex h-[72px] items-center justify-between gap-6" aria-label="Primary">
          <a href={`${base}#home`} className="group flex items-center gap-3" aria-label="Muhammad Ali Shibli, home">
            <Image
              src="/images/logo.png"
              alt=""
              width={40}
              height={40}
              priority
              className="size-10 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-rotate-6 group-hover:scale-110"
            />
            <span className="display text-[26px] tracking-[-0.06em] text-bone">
              MAS<span className="text-lime">.</span>
            </span>
            <span className="hidden font-mono text-[10px] uppercase leading-tight tracking-[0.18em] text-mute-2 xl:block">
              Full-stack
              <br />
              developer
            </span>
          </a>

          <ul className="hidden items-center gap-1 rounded-full border border-line bg-graphite/80 p-1 md:flex">
            {navLinks.map((l) => {
              const isActive = current === l.id;
              return (
                <li key={l.id}>
                  <a
                    href={`${base}#${l.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative block rounded-full px-4 py-2 text-[13px] transition-colors duration-300 ${
                      isActive ? "text-ink" : "text-mute hover:text-bone"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-lime"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{l.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={`${base}#contact`}
              className="hidden items-center gap-2.5 rounded-full border border-line px-4 py-2 text-[12px] text-bone transition-colors hover:border-lime/50 sm:flex"
            >
              <span className="pulse-dot" aria-hidden />
              Available for projects
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative grid size-11 place-items-center rounded-full border border-line bg-graphite md:hidden"
            >
              <span
                className={`absolute h-px w-4 bg-bone transition-transform duration-500 ease-[var(--ease-expo)] ${
                  open ? "rotate-45" : "-translate-y-[4px]"
                }`}
              />
              <span
                className={`absolute h-px w-4 bg-bone transition-transform duration-500 ease-[var(--ease-expo)] ${
                  open ? "-rotate-45" : "translate-y-[4px]"
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[90] flex flex-col bg-ink pt-[72px] md:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 38px) 36px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 38px) 36px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 38px) 36px)" }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="grid-lines mask-fade-b pointer-events-none absolute inset-0 opacity-60" />
            <nav className="wrap relative flex flex-1 flex-col justify-center" aria-label="Mobile">
              <ul className="space-y-1">
                {navLinks.map((l, i) => (
                  <li key={l.id} className="overflow-hidden">
                    <motion.a
                      href={`${base}#${l.id}`}
                      onClick={() => setOpen(false)}
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.8, ease: EASE, delay: 0.25 + i * 0.06 }}
                      className="flex items-baseline gap-4 py-1"
                    >
                      <span className="font-mono text-[11px] text-lime">0{i + 1}</span>
                      <span
                        className={`display text-[clamp(3rem,15vw,5.5rem)] ${
                          current === l.id ? "text-lime" : "text-bone"
                        }`}
                      >
                        {l.label}
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="wrap relative flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 text-sm text-mute"
            >
              <span className="flex items-center gap-2.5">
                <span className="pulse-dot" aria-hidden /> Available for projects
              </span>
              <a href={`mailto:${site.email}`} className="flex items-center gap-1 text-bone">
                Email me <ArrowUpRight size={14} aria-hidden />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
