import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { gsap, SplitText, prefersReducedMotion, EASE_OUT, VIEWPORT } from "@/lib/anim";
import { Eyebrow } from "@/components/ui/Eyebrow";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  /** Optional trailing word(s) rendered in clay — a restrained accent. */
  accent?: string;
  lede?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
  /** id for the <h2> — lets sections use aria-labelledby on the real heading. */
  id?: string;
}

/**
 * Shared section heading with a consistent entrance: words rise out of a
 * clipped line mask with a light stagger (GSAP SplitText + ScrollTrigger).
 * Under reduced motion the heading simply renders — no hidden state.
 */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  lede,
  align = "left",
  dark = false,
  className,
  id,
}: SectionHeadingProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = titleRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const split = new SplitText(el, { type: "words", wordsClass: "sh-word" });
      gsap.fromTo(
        split.words,
        { yPercent: 120, rotate: 2 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 0.9,
          ease: EASE_OUT,
          stagger: 0.055,
          scrollTrigger: { trigger: rootRef.current, start: VIEWPORT.start, once: VIEWPORT.once },
        },
      );
    }, rootRef);
    return () => ctx.revert();
  }, [title]);

  return (
    <div
      ref={rootRef}
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <div className={cn(align === "center" && "flex justify-center")}>
          <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        </div>
      )}
      <h2
        ref={titleRef}
        id={id}
        className={cn(
          "mt-4 text-h2 font-head font-semibold text-balance",
          dark ? "text-bone" : "text-ink-900",
        )}
      >
        {title}
        {accent && <span className={dark ? "text-clay-400" : "text-clay-600"}>{accent}</span>}
      </h2>
      {lede && (
        <p className={cn("mt-5 max-w-2xl text-lead", align === "center" && "mx-auto", dark ? "text-muted-dark" : "text-smoke")}>
          {lede}
        </p>
      )}
    </div>
  );
}
