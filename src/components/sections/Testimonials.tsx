import { testimonials } from "@/data/content";
import { cn } from "@/lib/cn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";

const avatarTones: Record<string, string> = {
  clay: "bg-clay-500 text-paper",
  brass: "bg-brass-500 text-ink-950",
  ink: "bg-ink-800 text-bone",
  bone: "bg-paper text-ink-900 ring-1 ring-ash",
};

const stripIcons: Record<string, IconName> = {
  users: "users",
  globe: "globe",
  building: "building",
};

function QuoteGlyph({ dark = false }: { dark?: boolean }) {
  return (
    <span aria-hidden="true" className={cn("font-head text-6xl leading-none", dark ? "text-clay-500/70" : "text-brass-400")}>
      “
    </span>
  );
}

/**
 * Testimonials — one editorial featured quote + a supporting grid, closed
 * by a metric strip. The dark card breaks the row rhythm.
 */
export function Testimonials() {
  const { featured, items, strip } = testimonials;

  return (
    <section id="stories" aria-labelledby="testimonials-title" className="bg-bone py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="testimonials-title" eyebrow={testimonials.eyebrow} title={testimonials.title} />

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {/* featured */}
          <Stagger className="lg:col-span-7" stagger={0.15}>
            <StaggerItem className="h-full">
              <figure className="relative flex h-full flex-col justify-between overflow-hidden rounded-lg border border-line bg-paper p-8 shadow-card lg:p-12">
                <div aria-hidden="true" className="absolute top-6 right-8 text-outline-ink opacity-40">
                  <span className="font-head text-8xl font-semibold">“</span>
                </div>
                <div>
                  <QuoteGlyph />
                  <blockquote className="mt-2 font-head text-2xl leading-snug font-medium text-ink-900 text-balance lg:text-[1.7rem]">
                    {featured.quote}
                  </blockquote>
                </div>
                <figcaption className="mt-10 flex items-center gap-4">
                  <span className={cn("grid size-12 place-items-center rounded-full text-sm font-bold", avatarTones[featured.tone])} aria-hidden="true">
                    {featured.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink-900">{featured.name}</p>
                    <p className="text-xs text-smoke">{featured.role}</p>
                  </div>
                </figcaption>
              </figure>
            </StaggerItem>
          </Stagger>

          {/* supporting grid */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Stagger className="grid flex-1 gap-5 sm:grid-cols-2 lg:grid-cols-1" stagger={0.1}>
              {items.map((item) => (
                <StaggerItem key={item.name} className="h-full">
                  <figure
                    className={cn(
                      "flex h-full flex-col justify-between rounded-lg border p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift",
                      item.tone === "ink"
                        ? "border-line-dark bg-ink-900 text-bone"
                        : "border-line bg-paper",
                    )}
                  >
                    <blockquote
                      className={cn(
                        "text-sm leading-relaxed",
                        item.tone === "ink" ? "text-ink-100" : "text-ink-800",
                      )}
                    >
                      {item.quote}
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3">
                      <span className={cn("grid size-9 place-items-center rounded-full text-[11px] font-bold", avatarTones[item.tone])} aria-hidden="true">
                        {item.initials}
                      </span>
                      <div>
                        <p className={cn("text-xs font-semibold", item.tone === "ink" ? "text-bone" : "text-ink-900")}>{item.name}</p>
                        <p className={cn("text-[11px]", item.tone === "ink" ? "text-muted-dark" : "text-smoke")}>{item.role}</p>
                      </div>
                    </figcaption>
                  </figure>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>

        {/* metric strip */}
        <Stagger className="mt-12 flex flex-col items-stretch justify-between gap-6 rounded-lg border border-line bg-paper/70 px-8 py-6 sm:flex-row sm:items-center" stagger={0.08}>
          {strip.map((item) => (
            <StaggerItem key={item.text} className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-clay-100 text-clay-600">
                <Icon name={stripIcons[item.icon]} size={18} />
              </span>
              <span className="text-sm font-semibold text-ink-900">{item.text}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
