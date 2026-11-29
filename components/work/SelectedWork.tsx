import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import WorkStack from "./WorkStack";
import { work } from "@/data/work";

/** Home-page teaser: first four concepts, with a link to the full /work page. */
export default function SelectedWork() {
  return (
    <section id="work" className="relative py-28 md:py-40" aria-label="Selected work">
      <div className="wrap">
        <SectionHead
          index="01"
          label="Selected work"
          title={["Selected *Work.*"]}
          aside={
            <>
              <span className="block text-xl text-bone md:text-2xl">Built with purpose. Designed to perform.</span>
              <span className="mt-3 block">
                Interface concepts from Showcase Studio — dashboards, storefronts and brand sites, each with its own
                visual identity and working interactions.
              </span>
            </>
          }
        />

        <div className="mt-16 md:mt-24">
          <WorkStack items={work.slice(0, 4)} total={work.length} />
        </div>

        <Reveal className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-line pt-10 md:mt-24 md:flex-row md:items-center">
          <p className="max-w-lg text-mute">
            Four of {work.length} concepts shown. See the full collection — SaaS, fintech, real estate, fitness and more.
          </p>
          <Link
            href="/work"
            className="group inline-flex h-14 items-center gap-3 rounded-full border border-line-2 pl-7 pr-2 text-[15px] text-bone transition-colors duration-500 hover:border-lime"
          >
            View all projects
            <span className="grid size-10 place-items-center rounded-full bg-lime text-ink transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight size={18} aria-hidden />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
