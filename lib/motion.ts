"use client";

import { useEffect, useLayoutEffect, useSyncExternalStore } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Shared in-view trigger for scroll reveals. The positive bottom margin starts
 * the animation just before an element enters the screen, so a fast flick on
 * mobile never lands on a blank, not-yet-revealed viewport.
 */
export const REVEAL_VIEWPORT = { once: true, margin: "0px 0px 15% 0px" } as const;

/** gsap.matchMedia query for phone-only scroll cinematics. */
export const MOBILE_MOTION = "(max-width: 767px) and (prefers-reduced-motion: no-preference)";

function subscribeMQ(query: string) {
  return (cb: () => void) => {
    const mq = window.matchMedia(query);
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
  };
}

export function useMediaQuery(query: string, serverValue = false) {
  return useSyncExternalStore(
    subscribeMQ(query),
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");

/* ---------- page-load gate: lets hero motion start after the preloader ---------- */

let loaded = false;
const listeners = new Set<() => void>();

export function markLoaded() {
  if (loaded) return;
  loaded = true;
  listeners.forEach((l) => l());
  // layout can shift once fonts/preloader settle
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

function subscribeLoaded(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function useLoaded() {
  return useSyncExternalStore(
    subscribeLoaded,
    () => loaded,
    () => false,
  );
}

/* ---------- WebGL support (computed once on the client) ---------- */

let webgl: boolean | null = null;
const noopSubscribe = () => () => {};

export function useWebGL() {
  return useSyncExternalStore(
    noopSubscribe,
    () => {
      if (webgl === null) {
        try {
          const c = document.createElement("canvas");
          webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
        } catch {
          webgl = false;
        }
      }
      return webgl;
    },
    () => false,
  );
}
