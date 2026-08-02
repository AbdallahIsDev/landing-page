import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { gsap, SplitText, EASE_OUT } from "@/lib/anim";
import { hero } from "@/data/content";
import { scrollToTarget } from "@/lib/scroll";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Magnetic } from "@/components/ui/Magnetic";
import { Placeholder } from "@/components/ui/Placeholder";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";

// Lazy-load the 3D chunk — keeps the main bundle lean and lets the hero
// paint instantly. The Suspense fallback doubles as the static poster.
const HeroCanvas = lazy(() => import("@/components/sections/hero/HeroCanvas"));

const AVATAR_TONES = ["bg-clay-500 text-paper", "bg-brass-500 text-ink-950", "bg-ink-800 text-bone", "bg-paper text-ink-900 ring-1 ring-ash"];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  // Plain mutable ref — read by R3F's useFrame without React re-renders.
  const scrollRef = useRef(0);
  const [canvasActive, setCanvasActive] = useState(false);
  const reduce = usePrefersReducedMotion();

  // Mount the 3D canvas only when the panel is near the viewport.
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setCanvasActive(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Scroll progress feed for the canvas (read in useFrame — no re-renders).
  useEffect(() => {
    if (reduce) return;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = max > 0 ? window.scrollY / max : 0;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [reduce]);

  // Entrance choreography: badge → headline chars → support → panel.
  useEffect(() => {
    if (reduce || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      const badge = contentRef.current?.querySelector("[data-hero-badge]");
      const lede = contentRef.current?.querySelector("[data-hero-lede]");
      const ctas = contentRef.current?.querySelector("[data-hero-ctas]");
      const proof = contentRef.current?.querySelector("[data-hero-proof]");
      const panel = panelRef.current;

      const tl = gsap.timeline({ defaults: { ease: EASE_OUT } });

      if (badge) tl.from(badge, { y: 18, opacity: 0, duration: 0.7 }, 0.1);

      if (titleRef.current) {
        const split = new SplitText(titleRef.current, {
          type: "lines,chars",
          linesClass: "split-line",
        });
        tl.from(
          split.chars,
          { yPercent: 130, duration: 1.0, stagger: 0.018 },
          0.3,
        );
      }

      if (lede) tl.from(lede, { y: 24, opacity: 0, duration: 0.8 }, 0.75);
      if (ctas) tl.from(ctas, { y: 24, opacity: 0, duration: 0.8 }, 0.85);
      if (proof) tl.from(proof, { y: 18, opacity: 0, duration: 0.8 }, 0.95);
      if (panel) tl.from(panel, { y: 48, opacity: 0, rotate: 1.2, duration: 1.1 }, 0.5);

      // Scroll-out: content drifts up, panel drifts down (parallax depth).
      if (sectionRef.current) {
        gsap.to(contentRef.current, {
          yPercent: -7,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to(panelRef.current, {
          yPercent: 9,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="Intro"
      className="relative overflow-clip bg-bone"
    >
      {/* vertical edge note — editorial detail, desktop only */}
      <p
        aria-hidden="true"
        className="absolute top-1/2 left-6 hidden -translate-y-1/2 rotate-180 text-caption text-ink-300 [writing-mode:vertical-rl] xl:block"
      >
        {hero.edgeNote}
      </p>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-32 pb-16 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pt-40 lg:pb-24">
        {/* ------------------------------------------------ copy column -- */}
        <div ref={contentRef} className="relative z-10 flex flex-col justify-center lg:col-span-7">
          <p
            data-hero-badge
            className="inline-flex w-fit items-center gap-2.5 rounded-full border border-ash bg-paper px-4 py-2 text-xs font-medium tracking-wide text-ink-700"
          >
            <span aria-hidden="true" className="size-2 animate-pulse-dot rounded-full bg-clay-500 motion-reduce:animate-none" />
            {hero.badge}
          </p>

          <h1
            ref={titleRef}
            className="mt-7 font-head text-display font-semibold text-ink-900 text-balance"
          >
            Build with <span className="text-clay-600">certainty.</span>
            <br />
            Finish with <span className="text-clay-600">margin.</span>
          </h1>

          <p data-hero-lede className="mt-7 max-w-xl text-lead text-smoke">
            {hero.lede}
          </p>

          <div data-hero-ctas className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Magnetic>
              <Button
                variant="clay"
                size="lg"
                href="#pricing"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("#pricing");
                }}
              >
                {hero.ctaPrimary}
              </Button>
            </Magnetic>
            <Button
              variant="outline"
              size="lg"
              icon="play"
              iconPosition="left"
              href="#method"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#method");
              }}
            >
              {hero.ctaSecondary}
            </Button>
          </div>

          {/* micro-proof row */}
          <div data-hero-proof className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="flex items-center">
              <div className="flex -space-x-2.5">
                {hero.proof.avatars.map((initials, i) => (
                  <span
                    key={initials}
                    className={`grid size-9 place-items-center rounded-full border-2 border-bone text-[11px] font-bold ${AVATAR_TONES[i % AVATAR_TONES.length]}`}
                    aria-hidden="true"
                  >
                    {initials}
                  </span>
                ))}
              </div>
              <span className="ml-3 text-sm font-medium text-ink-800">{hero.proof.text}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-smoke">
              <span className="flex items-center gap-0.5 text-brass-500" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Icon key={i} name="star" size={13} />
                ))}
              </span>
              {hero.proof.rating}
            </div>
          </div>
        </div>

        {/* ----------------------------------------------- 3D panel -------- */}
        <div className="lg:col-span-5">
          <div
            ref={panelRef}
            className="relative min-h-[420px] overflow-hidden rounded-lg border border-line-dark bg-ink-900 shadow-lift lg:min-h-[560px]"
          >
            {/* live badge */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2 rounded-full border border-line-dark bg-ink-950/70 px-3 py-1.5 backdrop-blur-sm">
              <span aria-hidden="true" className="size-1.5 animate-pulse-dot rounded-full bg-clay-400 motion-reduce:animate-none" />
              <span className="text-[10px] font-semibold tracking-[0.18em] text-bone/80 uppercase">
                Live · {hero.panel.liveLabel}
              </span>
            </div>

            {reduce ? (
              <Placeholder
                label={hero.panel.posterLabel}
                tone="dark"
                className="absolute inset-0 h-full w-full rounded-none border-0"
              />
            ) : (
              <Suspense
                fallback={
                  <Placeholder
                    label={hero.panel.posterLabel}
                    tone="dark"
                    className="absolute inset-0 h-full w-full rounded-none border-0"
                  />
                }
              >
                <div className="absolute inset-0">
                  <ErrorBoundary
                    fallback={
                      <Placeholder
                        label={hero.panel.posterLabel}
                        tone="dark"
                        className="absolute inset-0 h-full w-full rounded-none border-0"
                      />
                    }
                  >
                    <HeroCanvas scrollRef={scrollRef} active={canvasActive} />
                  </ErrorBoundary>
                </div>
              </Suspense>
            )}

            {/* bottom caption bar */}
            <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-3 border-t border-line-dark bg-ink-950/70 px-4 py-3 backdrop-blur-sm">
              <p className="text-[11px] tracking-wide text-muted-dark">{hero.panel.caption}</p>
              <span className="rounded-sm border border-line-dark px-2 py-0.5 text-[10px] font-semibold tracking-widest text-brass-300">
                24K PTS
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <div className="pointer-events-none relative z-10 -mt-4 mb-8 hidden justify-center lg:flex">
        <div className="flex animate-bounce flex-col items-center gap-1 text-ink-300 motion-reduce:animate-none">
          <span className="text-[10px] font-semibold tracking-[0.3em] uppercase">Scroll</span>
          <Icon name="chevronDown" size={14} />
        </div>
      </div>
    </section>
  );
}
