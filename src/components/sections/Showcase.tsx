import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/anim";
import { showcase } from "@/data/content";
import { cn } from "@/lib/cn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";

/* Chart data for the mock — weeks 10–24, actual vs plan. */
const BARS = [62, 64, 63, 68, 71, 70, 74, 77, 76, 81, 83, 82, 88, 94];

const SIDEBAR: { icon: IconName; label: string; active?: boolean }[] = [
  { icon: "home", label: "Sites" },
  { icon: "calendar", label: "Schedule", active: true },
  { icon: "message", label: "RFIs" },
  { icon: "task", label: "Punch" },
  { icon: "money", label: "Budget" },
  { icon: "settings", label: "Settings" },
];

/**
 * Product showcase — a hand-built dashboard mock inside a browser frame.
 * No stock "laptop with app" render: the UI is real markup, so it stays
 * crisp at any size and matches the design system exactly. GSAP handles
 * the scroll parallax (frame + floating cards at different depths).
 */
export function Showcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const cardARef = useRef<HTMLDivElement>(null);
  const cardBRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      // Depth layers: frame moves slowest, cards float past it.
      gsap.to(frameRef.current, {
        yPercent: -5,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 1 },
      });
      gsap.to(cardARef.current, {
        yPercent: -16,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 1 },
      });
      gsap.to(cardBRef.current, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="field-board"
      aria-labelledby="showcase-title"
      className="overflow-clip bg-paper/50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="showcase-title"
          eyebrow={showcase.eyebrow}
          title={showcase.title}
          lede={showcase.lede}
        />

        <Reveal className="relative mt-16" y={48}>
          {/* ------------------------------------------------ browser frame */}
          <div ref={frameRef} className="relative">
            <div className="overflow-hidden rounded-lg border border-line bg-paper shadow-lift">
              {/* chrome */}
              <div className="flex items-center gap-3 border-b border-line bg-surface-muted px-4 py-3">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-clay-400" />
                  <span className="size-2.5 rounded-full bg-brass-400" />
                  <span className="size-2.5 rounded-full bg-ink-200" />
                </span>
                <span className="mx-auto flex items-center gap-2 rounded-sm border border-line bg-paper px-3 py-1 text-[11px] text-smoke">
                  <Icon name="lock" size={11} className="text-ink-300" />
                  {showcase.url}
                </span>
                <span className="hidden items-center gap-1.5 text-[10px] font-semibold tracking-widest text-clay-600 uppercase sm:flex">
                  <span className="size-1.5 animate-pulse-dot rounded-full bg-clay-500 motion-reduce:animate-none" />
                  Live
                </span>
              </div>

              {/* app body */}
              <div className="grid sm:grid-cols-[190px_1fr]">
                {/* sidebar */}
                <aside className="hidden border-r border-line bg-surface-muted/60 p-4 sm:block" aria-hidden="true">
                  <ul className="space-y-1">
                    {SIDEBAR.map((item) => (
                      <li
                        key={item.label}
                        className={cn(
                          "flex items-center gap-2.5 rounded-sm px-3 py-2 text-[12px] font-medium",
                          item.active
                            ? "bg-ink-900 text-bone shadow-hard"
                            : "text-ink-500",
                        )}
                      >
                        <Icon name={item.icon} size={15} />
                        {item.label}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 rounded-sm border border-dashed border-ink-200 p-3">
                    <p className="text-[10px] font-semibold tracking-widest text-ink-300 uppercase">Site 47</p>
                    <p className="mt-1 text-[11px] text-ink-500">Meridian Tower · Vancouver</p>
                  </div>
                </aside>

                {/* main */}
                <div className="p-4 sm:p-6">
                  {/* KPI chips */}
                  <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {showcase.kpis.map((kpi) => (
                      <div key={kpi.label} className="rounded-sm border border-line bg-surface-muted/40 p-3">
                        <p className="text-[10px] font-semibold tracking-widest text-smoke uppercase">{kpi.label}</p>
                        <div className="mt-1.5 flex items-baseline gap-2">
                          <span className="font-head text-2xl font-semibold text-ink-900 tnum">{kpi.value}</span>
                          <span
                            className={cn(
                              "text-[10px] font-semibold",
                              kpi.tone === "clay" && "text-clay-600",
                              kpi.tone === "brass" && "text-brass-600",
                              kpi.tone === "bone" && "text-ink-400",
                            )}
                          >
                            {kpi.trend}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* chart */}
                  <div className="mt-4 rounded-sm border border-line p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] font-semibold tracking-wide text-ink-700">{showcase.chartCaption}</p>
                      <span className="flex items-center gap-3 text-[10px] text-smoke">
                        <span className="flex items-center gap-1"><span className="h-1.5 w-3 rounded-full bg-ink-200" /> plan</span>
                        <span className="flex items-center gap-1"><span className="h-1.5 w-3 rounded-full bg-clay-500" /> actual</span>
                      </span>
                    </div>
                    <div className="mt-4 flex h-28 items-end gap-1.5" aria-hidden="true">
                      {BARS.map((v, i) => (
                        <div key={i} className="flex h-full flex-1 flex-col justify-end gap-0.5">
                          <div
                            className={cn(
                              "w-full rounded-t-sm",
                              i === BARS.length - 1 ? "bg-clay-500" : "bg-ink-200/70",
                            )}
                            style={{ height: `${v}%` }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* site map strip */}
                  <div className="mt-4 grid gap-4 md:grid-cols-[1fr_200px]">
                    <div className="relative overflow-hidden rounded-sm border border-line bg-grid-light" aria-hidden="true">
                      {/* ASSET-03: live site map view — drop a real site plan/photo here */}
                      <div className="relative flex h-32 items-center justify-center">
                        <span className="absolute inset-0 bg-hatch" />
                        <span className="relative z-10 rounded-full border border-line bg-paper/90 px-3 py-1 text-[10px] font-medium tracking-wide text-smoke">
                          ASSET-03 · Live site map
                        </span>
                        <span className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                          <Icon name="mapPin" size={22} className="text-clay-500" />
                        </span>
                      </div>
                    </div>
                    <ul className="flex flex-col justify-center gap-2">
                      {showcase.siteChips.map((chip) => (
                        <li key={chip} className="flex items-center gap-2 rounded-sm border border-line bg-surface-muted/60 px-3 py-2 text-[11px] font-medium text-ink-700">
                          <span className="size-1.5 rounded-full bg-clay-500" />
                          {chip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ------------------------------------------- floating cards ---- */}
          <div
            ref={cardARef}
            className="absolute -top-8 -right-3 hidden w-64 rounded-md border border-line bg-paper p-4 shadow-lift lg:block"
          >
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-sm bg-clay-100 text-clay-600">
                <Icon name="invoice" size={18} />
              </span>
              <div>
                <p className="text-[13px] font-semibold text-ink-900">{showcase.cards[0].title}</p>
                <p className="mt-0.5 text-[11px] text-smoke">{showcase.cards[0].meta}</p>
              </div>
            </div>
          </div>

          <div
            ref={cardBRef}
            className="absolute -bottom-10 -left-3 hidden w-64 rounded-md border border-line-dark bg-ink-900 p-4 text-bone shadow-lift lg:block"
          >
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-sm bg-brass-500/15 text-brass-300">
                <Icon name="message" size={18} />
              </span>
              <div>
                <p className="text-[13px] font-semibold">{showcase.cards[1].title}</p>
                <p className="mt-0.5 text-[11px] text-muted-dark">{showcase.cards[1].meta}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
