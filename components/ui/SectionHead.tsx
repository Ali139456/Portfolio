import type { ReactNode } from "react";
import SplitText from "./SplitText";
import Reveal from "./Reveal";
import DriftLines from "./DriftLines";

/** Editorial section header: index + label rail, oversized title, optional aside. */
export default function SectionHead({
  index,
  label,
  title,
  aside,
  className = "",
}: {
  index: string;
  label: string;
  title: string[];
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`grid gap-8 lg:grid-cols-12 lg:items-end ${className}`}>
      <div className="lg:col-span-8">
        <Reveal className="mb-6 flex items-center gap-4">
          <span className="font-mono text-[11px] text-lime">{index}</span>
          <span className="h-px w-10 bg-line-2" />
          <span className="eyebrow">{label}</span>
        </Reveal>
        <DriftLines>
          <SplitText
            lines={title}
            className="display text-[clamp(2.75rem,8.5vw,8.5rem)] text-bone"
          />
        </DriftLines>
      </div>
      {aside ? (
        <Reveal delay={0.2} className="text-base leading-relaxed text-mute lg:col-span-4 lg:pb-3">
          {aside}
        </Reveal>
      ) : null}
    </div>
  );
}
