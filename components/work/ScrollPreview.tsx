"use client";

import { useEffect, useRef } from "react";

/**
 * Plays a full-page screenshot like a screen recording: the image glides from the top
 * of the site to the bottom and back. A small poster (first screen) shows instantly; the
 * tall capture fades in once decoded, so there is never an empty or broken frame.
 * Runs only while on screen; static for reduced motion.
 */
export default function ScrollPreview({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = frame.current;
    const im = img.current;
    if (!el || !im) return;

    const setHeight = () => el.style.setProperty("--frame-h", `${el.clientHeight}px`);
    const ready = () => {
      if (!im.naturalWidth) return;
      // longer pages scroll for longer, at a readable pace
      const ratio = im.naturalHeight / im.naturalWidth;
      el.style.setProperty("--shot-dur", `${Math.min(34, Math.max(9, ratio * 2.6)).toFixed(1)}s`);
      el.setAttribute("data-ready", "");
    };
    setHeight();
    if (im.complete) ready();
    im.addEventListener("load", ready);

    const ro = new ResizeObserver(setHeight);
    ro.observe(el);
    // start fetching well before the card arrives; animate only while visible
    const io = new IntersectionObserver(
      ([e]) => el.toggleAttribute("data-playing", e.isIntersecting),
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => {
      im.removeEventListener("load", ready);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div ref={frame} className="shot-frame absolute inset-0 overflow-hidden bg-graphite">
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny pre-optimised poster */}
      <img src={poster} alt="" aria-hidden decoding="async" className="absolute inset-0 block h-full w-full object-cover object-top" />
      {/* eslint-disable-next-line @next/next/no-img-element -- pre-optimised webp of unknown height */}
      <img
        ref={img}
        src={src}
        alt={alt}
        decoding="async"
        className="shot relative block w-full opacity-0 transition-opacity duration-700"
      />
    </div>
  );
}
