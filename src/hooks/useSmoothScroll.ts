import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/anim";
import { setLenis } from "@/lib/scroll";

/**
 * Boots Lenis smooth scrolling and keeps it locked to GSAP's ticker so
 * ScrollTrigger positions stay perfectly in sync (no scroll-jank, no
 * rubber-banding between two scroll drivers).
 *
 * Reduced-motion users get native scrolling — deliberately.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      autoRaf: false, // we drive raf from GSAP's ticker
      anchors: false, // we handle anchor scrolling ourselves
      duration: 1.15,
      smoothWheel: true,
    });
    setLenis(lenis);

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);
}
