import { stats } from "@/data/content";
import { cn } from "@/lib/cn";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Stagger, StaggerItem, Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

const toneText: Record<string, string> = {
  clay: "text-clay-400",
  brass: "text-brass-300",
  bone: "text-bone",
};

/**
 * Results band — full-bleed ink section with scroll-triggered counters.
 * Dark surface for page rhythm between two light sections.
 */
export function Stats() {
  return (
    <section id="results" aria-labelledby="stats-title" className="grain relative overflow-clip bg-ink-900 py-24 text-bone lg:py-32">
      {/* faint site-grid backdrop */}
      <div aria-hidden="true" className="absolute inset-0 bg-grid-dark opacity-60" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow dark>{stats.eyebrow}</Eyebrow>
              <h2 id="stats-title" className="mt-4 font-head text-h2 font-semibold text-balance">
                {stats.title}
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-muted-dark">{stats.lede}</p>
              <a
                href="#top"
                onClick={(e) => e.preventDefault()}
                className="link-underline mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-clay-400"
              >
                {stats.link}
                <Icon name="arrowUpRight" size={15} />
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Stagger className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line-dark bg-line-dark sm:grid-cols-2" stagger={0.1}>
              {stats.items.map((item) => (
                <StaggerItem key={item.label} className="h-full">
                  <div className="flex h-full flex-col justify-between gap-6 bg-ink-900 p-8 transition-colors duration-300 hover:bg-ink-800 lg:p-10">
                    <p
                      className={cn(
                        "font-head text-[2.6rem] leading-none font-semibold tracking-tight lg:text-6xl",
                        toneText[item.tone],
                      )}
                    >
                      <AnimatedCounter
                        value={item.value}
                        decimals={"decimals" in item ? item.decimals : 0}
                        suffix={item.suffix}
                        className="tnum"
                      />
                    </p>
                    <div>
                      <p className="font-head text-lg font-medium">{item.label}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-dark">{item.note}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}
