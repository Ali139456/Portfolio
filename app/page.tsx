import Hero from "@/components/hero/Hero";
import SelectedWork from "@/components/work/SelectedWork";
import About from "@/components/about/About";
import Experience from "@/components/experience/Experience";
import TechStack from "@/components/stack/TechStack";
import Services from "@/components/services/Services";
import Contact from "@/components/contact/Contact";

const ticker = ["Websites", "SaaS Platforms", "Dashboards", "E-commerce", "Animated Interfaces", "AI Features"];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Capability ticker */}
      <div aria-hidden className="overflow-hidden border-y border-line bg-lime py-4 text-ink">
        <div className="marquee" style={{ ["--speed" as string]: "35s" }}>
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {ticker.map((t) => (
                <span key={t + k} className="flex items-center whitespace-nowrap px-6 font-display text-2xl font-medium tracking-[-0.03em] md:text-3xl">
                  {t}
                  <span className="ml-12 text-xl">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <SelectedWork />
      <About />
      <Experience />
      <TechStack />
      <Services />
      <Contact />
    </>
  );
}
