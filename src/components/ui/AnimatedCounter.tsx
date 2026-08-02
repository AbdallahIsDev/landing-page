import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/anim";

/**
 * Animated number counter. Tweens from 0 to `value` when scrolled into view
 * (once), formatting with tabular numerals so layout never jitters.
 * Reduced-motion users get the final value rendered immediately.
 */
export function AnimatedCounter({
  value,
  decimals = 0,
  suffix = "",
  className,
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const format = (v: number) =>
      new Intl.NumberFormat("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }).format(v) + suffix;

    if (prefersReducedMotion()) {
      el.textContent = format(value);
      return;
    }

    const state = { v: 0 };
    const tween = gsap.to(state, {
      v: value,
      duration: 1.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        once: true,
      },
      onUpdate: () => {
        el.textContent = format(state.v);
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [value, decimals, suffix]);

  // Rendered "0" is immediately overwritten by the effect above; keeping it
  // as the initial paint avoids an empty span flash.
  return (
    <span ref={ref} className={className} aria-label={`${value}${suffix}`}>
      0
    </span>
  );
}
