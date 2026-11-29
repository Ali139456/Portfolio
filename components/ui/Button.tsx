import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import Magnetic from "./Magnetic";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
  external?: boolean;
  className?: string;
};

/** Pill button with a rolling label and magnetic pull. */
export default function Button({ href, children, variant = "solid", external, className = "" }: Props) {
  const solid = variant === "solid";
  return (
    <Magnetic>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        data-cursor="hide"
        className={`group relative inline-flex h-14 items-center gap-3 overflow-hidden rounded-full pl-7 pr-2 text-[15px] font-medium transition-colors duration-500 ${
          solid
            ? "bg-lime text-ink"
            : "border border-line-2 text-bone hover:border-lime/60"
        } ${className}`}
      >
        <span className="relative block overflow-hidden">
          <span className="block transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-full">
            {children}
          </span>
          <span
            aria-hidden
            className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0"
          >
            {children}
          </span>
        </span>
        <span
          className={`grid size-10 place-items-center rounded-full transition-transform duration-500 ease-[var(--ease-expo)] group-hover:rotate-45 ${
            solid ? "bg-ink text-lime" : "bg-graphite-2 text-lime"
          }`}
        >
          <ArrowUpRight size={18} aria-hidden />
        </span>
      </a>
    </Magnetic>
  );
}
