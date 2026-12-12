"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { EASE, REVEAL_VIEWPORT } from "@/lib/motion";

type Props = HTMLMotionProps<"div"> & { delay?: number; y?: number };

/** Fade-and-rise when scrolled into view. */
export default function Reveal({ delay = 0, y = 20, children, ...rest }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{
        y: { duration: 0.6, ease: EASE, delay },
        // opacity lands fast so content is readable almost immediately
        opacity: { duration: 0.35, ease: "easeOut", delay },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
