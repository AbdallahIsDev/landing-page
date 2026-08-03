import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

// Register once at module load — every consumer imports from this module so
// plugins are guaranteed registered before any timeline is created.
gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Global reduced-motion gate. All GSAP choreography checks this and bails
 * early; content is fully visible by default (nothing is hidden in CSS that
 * JS must reveal), so skipping animations is safe and accessible.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Shared easing — a confident expo-style out used across choreography. */
export const EASE_OUT = "power4.out";

/** Default trigger line for scroll reveals (element enters lower viewport). */
export const VIEWPORT = { start: "top 82%", once: true };

export { gsap, ScrollTrigger, SplitText };
