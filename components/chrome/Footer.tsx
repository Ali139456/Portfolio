import { ArrowUpRight } from "lucide-react";
import { navLinks, site } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    { label: "GitHub", href: site.github },
    { label: "LinkedIn", href: site.linkedin },
    { label: "WhatsApp", href: site.whatsapp },
  ];

  return (
    <footer className="relative overflow-hidden rounded-t-[28px] bg-lime text-ink md:rounded-t-[44px]">
      {/* faint grid on lime */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(to_right,#080a09_1px,transparent_1px),linear-gradient(to_bottom,#080a09_1px,transparent_1px)] [background-size:88px_88px]"
      />

      <div className="wrap relative pt-16 md:pt-24">
        {/* CTA */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60">( Next step )</p>
            <p className="display mt-5 text-[clamp(2.75rem,7.5vw,7.5rem)] text-ink">
              Let&apos;s build something
              <br />
              <span className="italic">remarkable.</span>
            </p>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-4 lg:items-end">
            <span className="inline-flex w-fit items-center gap-2.5 rounded-full bg-ink px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-lime">
              <span className="pulse-dot" aria-hidden /> Available for projects
            </span>
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-3 text-[clamp(1.15rem,1.8vw,1.6rem)] font-medium"
            >
              <span className="relative break-all">
                {site.email}
                <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-right scale-x-100 bg-ink transition-transform duration-700 ease-[var(--ease-expo)] group-hover:origin-left group-hover:scale-x-0" />
              </span>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-lime transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight size={18} aria-hidden />
              </span>
            </a>
          </div>
        </div>

        {/* Columns */}
        <div className="mt-16 grid grid-cols-2 gap-10 border-t border-ink/15 pt-10 md:mt-24 md:grid-cols-4">
          <nav aria-label="Footer">
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/55">Index</p>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`/#${l.id}`} className="group inline-flex items-center gap-2 text-[17px] font-medium">
                    <span className="h-px w-0 bg-ink transition-all duration-500 group-hover:w-4" />
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="/work" className="group inline-flex items-center gap-2 text-[17px] font-medium">
                  <span className="h-px w-0 bg-ink transition-all duration-500 group-hover:w-4" />
                  All projects
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/55">Elsewhere</p>
            <ul className="space-y-2.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[17px] font-medium"
                  >
                    {s.label}
                    <ArrowUpRight
                      size={15}
                      aria-hidden
                      className="opacity-40 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/55">Contact</p>
            <ul className="space-y-2.5 text-[17px] font-medium">
              <li>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {site.whatsappDisplay}
                </a>
              </li>
              <li className="text-ink/70">{site.location}</li>
              <li className="text-ink/70">PKT · GMT+5</li>
            </ul>
          </div>

          <div>
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/55">Currently</p>
            <p className="text-[17px] font-medium leading-snug">
              Full-Stack Developer
              <br />
              <span className="text-ink/70">at Digitalis Global</span>
            </p>
          </div>
        </div>
      </div>

      {/* Wordmark, cropped by the bottom edge */}
      <div aria-hidden className="relative mt-14 select-none overflow-hidden md:mt-20">
        <p className="display translate-y-[18%] whitespace-nowrap text-center text-[clamp(4.5rem,17vw,22rem)] leading-[0.8] tracking-[-0.06em] text-ink">
          Ali Shibli<span className="text-ink/30">.</span>
        </p>
      </div>

      <div className="relative bg-ink text-bone/70">
        <div className="wrap flex flex-col justify-between gap-2 py-5 font-mono text-[11px] uppercase tracking-[0.16em] sm:flex-row">
          <span>© {year} Muhammad Ali Shibli</span>
          <span>Built with Next.js · GSAP · Three.js</span>
        </div>
      </div>
    </footer>
  );
}
