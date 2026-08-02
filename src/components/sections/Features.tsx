import { features } from "@/data/content";
import { cn } from "@/lib/cn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";

/* Bento wiring — which hugeicon renders per cell (kept explicit so the
   bento composition is readable at a glance). */
const cellIcons: Record<string, IconName> = {
  flagship: "robot",
  dark: "wallet",
  rowThree: "clipboard",
  rowTwo: "message",
  rowThreeB: "file",
  offline: "smartphone",
};

/* ------------------------------------------------------------------ */
/* Schedule board mock (lives inside the flagship bento cell)          */
/* ------------------------------------------------------------------ */
const BOARD_ROWS = [
  { task: "Level 4 slab pour", trade: "Concrete", status: "On track", pct: 72, tone: "clay" },
  { task: "Curtain wall — N. façade", trade: "Glazing", status: "On track", pct: 48, tone: "clay" },
  { task: "MEP rough-in, L3", trade: "Mechanical", status: "At risk", pct: 61, tone: "brass", risk: "AI: slip +4 days" },
  { task: "Drywall, units 20–34", trade: "Finishes", status: "Done", pct: 100, tone: "bone" },
] as const;

function ScheduleBoardMock() {
  return (
    <div className="mt-8 overflow-hidden rounded-md border border-line bg-paper shadow-card" aria-hidden="true">
      <div className="flex items-center justify-between border-b border-line bg-surface-muted px-4 py-2.5">
        <p className="text-[11px] font-semibold tracking-[0.14em] text-ink-600 uppercase">
          Daily board · Week 24
        </p>
        <span className="flex items-center gap-1.5 text-[10px] font-medium tracking-wide text-smoke">
          <span className="size-1.5 rounded-full bg-clay-500" /> Live from site
        </span>
      </div>
      <ul className="divide-y divide-line">
        {BOARD_ROWS.map((row) => (
          <li key={row.task} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-4 py-3 sm:grid-cols-[1.4fr_1fr_auto_1fr]">
            <p className="truncate text-[13px] font-medium text-ink-900">{row.task}</p>
            <p className="hidden text-[11px] text-smoke sm:block">{row.trade}</p>
            <span
              className={cn(
                "w-fit rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide",
                row.status === "Done" && "bg-ink-900 text-bone",
                row.status === "On track" && "bg-clay-100 text-clay-700",
                row.status === "At risk" && "bg-brass-100 text-brass-600",
              )}
            >
              {row.status}
            </span>
            <div className="col-span-2 flex items-center gap-2 sm:col-span-1">
              <div className="h-1.5 w-full max-w-24 overflow-hidden rounded-full bg-ash/60">
                <div
                  className={cn(
                    "h-full rounded-full",
                    row.tone === "clay" && "bg-clay-500",
                    row.tone === "brass" && "bg-brass-500",
                    row.tone === "bone" && "bg-ink-700",
                  )}
                  style={{ width: `${row.pct}%` }}
                />
              </div>
              <span className="text-[10px] font-semibold text-ink-500 tnum">{row.pct}%</span>
            </div>
            {"risk" in row && row.risk ? (
              <p className="col-span-2 flex items-center gap-1 text-[10px] font-medium text-brass-600 sm:col-span-1">
                <Icon name="alert" size={11} /> {row.risk}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between border-t border-line bg-surface-muted px-4 py-2.5">
        <p className="text-[10px] tracking-wide text-smoke">
          Schedule Guard AI — weather window for slab pour: <span className="font-semibold text-ink-800">Thu, 6:00–14:00</span>
        </p>
        <Icon name="sunCloud" size={14} className="text-brass-500" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Features — bento with real hierarchy, not a row of identical cards  */
/* ------------------------------------------------------------------ */
export function Features() {
  const flagship = features.cells[0];
  const dark = features.cells[3]; // Budget pulse — the dark rhythm cell
  const rowThree = [features.cells[1], features.cells[2], features.cells[4]];
  const offline = features.cells[5];

  return (
    <section id="product" aria-labelledby="features-title" className="bg-bone py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="features-title"
          eyebrow={features.eyebrow}
          title={features.title}
          lede={features.lede}
        />

        <Stagger className="mt-14 grid gap-5 md:grid-cols-6" stagger={0.08}>
          {/* flagship — schedule guard (spans 4, taller) */}
          <StaggerItem className="md:col-span-4">
            <article className="flex h-full flex-col rounded-lg border border-line bg-paper p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift lg:p-9">
              <div className="flex items-start justify-between gap-4">
                <div className="flex size-12 items-center justify-center rounded-sm bg-clay-100 text-clay-600">
                  <Icon name={cellIcons.flagship} size={24} />
                </div>
                <span className="rounded-full border border-clay-500/30 bg-clay-50 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-clay-600 uppercase">
                  Flagship
                </span>
              </div>
              <h3 className="mt-5 font-head text-h3 font-semibold text-ink-900">{flagship.title}</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-smoke">{flagship.copy}</p>
              <ScheduleBoardMock />
            </article>
          </StaggerItem>

          {/* budget pulse — dark cell for rhythm */}
          <StaggerItem className="md:col-span-2">
            <article className="flex h-full flex-col justify-between rounded-lg border border-line-dark bg-ink-900 p-7 text-bone shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
              <div>
                <div className="flex size-12 items-center justify-center rounded-sm bg-brass-500/15 text-brass-300">
                  <Icon name={cellIcons.dark} size={24} />
                </div>
                <h3 className="mt-5 font-head text-h3 font-semibold">{dark.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-dark">{dark.copy}</p>
              </div>
              {/* mini cost-line mock */}
              <div className="mt-8 space-y-2.5" aria-hidden="true">
                {[
                  { label: "Structure", v: 82, tone: "bg-clay-400" },
                  { label: "MEP", v: 64, tone: "bg-brass-400" },
                  { label: "Finishes", v: 31, tone: "bg-ink-200" },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-3">
                    <span className="w-16 text-[10px] tracking-wide text-muted-dark uppercase">{row.label}</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-700">
                      <div className={cn("h-full rounded-full", row.tone)} style={{ width: `${row.v}%` }} />
                    </div>
                    <span className="w-8 text-right text-[10px] font-semibold text-bone/80 tnum">{row.v}%</span>
                  </div>
                ))}
              </div>
            </article>
          </StaggerItem>

          {/* row of three standard cells */}
          {rowThree.map((cell, i) => (
            <StaggerItem key={cell.title} className="md:col-span-2">
              <article className="group flex h-full flex-col rounded-lg border border-line bg-paper p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-clay-500/40 hover:shadow-lift">
                <div className="flex size-12 items-center justify-center rounded-sm bg-surface-muted text-ink-700 transition-colors duration-300 group-hover:bg-clay-100 group-hover:text-clay-600">
                  <Icon name={i === 0 ? cellIcons.rowThree : i === 1 ? cellIcons.rowTwo : cellIcons.rowThreeB} size={24} />
                </div>
                <h3 className="mt-5 font-head text-h3 font-semibold text-ink-900">{cell.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-smoke">{cell.copy}</p>
              </article>
            </StaggerItem>
          ))}

          {/* offline strip — full width, horizontal rhythm */}
          <StaggerItem className="md:col-span-6">
            <article className="flex flex-col items-start gap-6 rounded-lg border border-dashed border-ink-300/60 bg-surface-muted/50 p-7 sm:flex-row sm:items-center lg:p-8">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-sm bg-ink-900 text-brass-300">
                <Icon name={cellIcons.offline} size={24} />
              </div>
              <div className="flex-1">
                <h3 className="font-head text-h3 font-semibold text-ink-900">{offline.title}</h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-smoke">{offline.copy}</p>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2">
                <Icon name="signal" size={14} className="text-clay-500" />
                <Icon name="wifi" size={14} className="text-ink-300" />
                <span className="text-[11px] font-medium text-smoke">syncs itself</span>
              </div>
            </article>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
