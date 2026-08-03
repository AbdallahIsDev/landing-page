import Lenis from "lenis";

/**
 * Module-level singleton handle to the active Lenis instance.
 * Components that need programmatic scrolling (nav links, back-to-top,
 * mobile-menu scroll lock) import from here instead of threading props.
 */
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function getLenis() {
  return lenis;
}

/** Smooth-scroll to a CSS selector target, offset for the fixed nav. */
export function scrollToTarget(target: string) {
  if (lenis) {
    lenis.scrollTo(target, { offset: -84, duration: 1.3 });
  } else {
    document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  }
}

export function lockScroll() {
  lenis?.stop();
}

export function unlockScroll() {
  lenis?.start();
}
