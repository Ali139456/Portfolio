"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

type Props = {
  /** One string per visual line. Wrap words in *asterisks* to highlight them in lime. */
  lines: string[];
  className?: string;
  lineClassName?: string;
  /** Animate on mount when true; otherwise animates when scrolled into view. */
  play?: boolean;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p";
};

export default function SplitText({
  lines,
  className,
  lineClassName = "",
  play,
  delay = 0,
  stagger = 0.06,
  as = "h2",
}: Props) {
  const Tag = motion[as];
  const controlled = play !== undefined;
  let wordIndex = 0;

  return (
    <Tag
      className={className}
      initial="hidden"
      {...(controlled
        ? { animate: play ? "show" : "hidden" }
        : { whileInView: "show", viewport: { once: true, margin: "0px 0px -12% 0px" } })}
    >
      {lines.map((line, li) => (
        <span key={li} className={`block ${lineClassName}`}>
          {line.split(" ").map((raw, wi) => {
            const accent = raw.startsWith("*") && raw.endsWith("*");
            const word = accent ? raw.slice(1, -1) : raw;
            const i = wordIndex++;
            return (
              <span
                key={wi}
                className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom"
              >
                <motion.span
                  className={`inline-block will-change-transform ${accent ? "text-lime" : ""}`}
                  variants={{
                    hidden: { y: "108%", rotate: 4 },
                    show: {
                      y: "0%",
                      rotate: 0,
                      transition: { duration: 1.05, ease: EASE, delay: delay + i * stagger },
                    },
                  }}
                >
                  {word}
                </motion.span>
                {wi < line.split(" ").length - 1 ? " " : null}
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
