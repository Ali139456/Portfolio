import Hero from "@/components/hero/Hero";
import SelectedWork from "@/components/work/SelectedWork";
import About from "@/components/about/About";
import Experience from "@/components/experience/Experience";
import TechStack from "@/components/stack/TechStack";
import Services from "@/components/services/Services";
import Contact from "@/components/contact/Contact";
import Ticker from "@/components/ui/Ticker";
import MobileScrollFX from "@/components/chrome/MobileScrollFX";

const ticker = ["Websites", "SaaS Platforms", "Dashboards", "E-commerce", "Animated Interfaces", "AI Features"];

export default function Home() {
  return (
    <>
      <MobileScrollFX />
      <Hero />

      <Ticker items={ticker} />

      <SelectedWork />
      <About />
      <Experience />
      <TechStack />
      <Services />
      <Contact />
    </>
  );
}
