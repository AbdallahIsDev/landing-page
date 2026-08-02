import { howItWorks } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Placeholder } from "@/components/ui/Placeholder";

const stepIcons: IconName[] = ["plug", "smartphone", "chart"];

/**
 * How it works — three numbered steps on a ruled connector line, with a
 * site-photo slot alongside (ASSET-01) that keeps the page tactile.
 */
export function HowItWorks() {
  return (
    <section id="method" aria-labelledby="method-title" className="bg-bone py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="method-title" eyebrow={howItWorks.eyebrow} title={howItWorks.title} lede={howItWorks.lede} />

        <div className="mt-16 grid gap-12 lg:grid-cols-5 lg:gap-10">
          {/* steps */}
          <div className="lg:col-span-3">
            <Stagger className="relative" stagger={0.12}>
              {/* ruled connector */}
              <div aria-hidden="true" className="absolute top-7 right-0 left-0 hidden h-px border-t border-dashed border-ink-300/70 md:block" />
              <ol className="grid gap-10 md:grid-cols-3 md:gap-6">
                {howItWorks.steps.map((step, i) => (
                  <StaggerItem key={step.n}>
                    <li className="relative flex h-full flex-col">
                      <div className="relative z-10 flex items-center gap-4">
                        <span className="grid size-14 place-items-center rounded-full border border-line bg-paper shadow-card">
                          <Icon name={stepIcons[i]} size={22} className="text-clay-600" />
                        </span>
                        <span className="font-head text-5xl font-semibold text-outline-ink" aria-hidden="true">
                          {step.n}
                        </span>
                      </div>
                      <h3 className="mt-6 font-head text-h3 font-semibold text-ink-900">{step.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-smoke">{step.copy}</p>
                      <p className="mt-4 flex items-center gap-1.5 text-xs font-medium text-brass-600">
                        <Icon name="check" size={13} />
                        {step.note}
                      </p>
                    </li>
                  </StaggerItem>
                ))}
              </ol>
            </Stagger>

            {/* time-to-value chip */}
            <div className="mt-12 flex flex-wrap items-center gap-4 rounded-md border border-line bg-paper p-5 shadow-card">
              <Icon name="timer" size={22} className="text-clay-600" />
              <p className="text-sm text-ink-800">
                Median time to first live report:{" "}
                <span className="font-head font-semibold text-clay-600">4 days</span> — measured across 1,200+ onboarding calls
              </p>
            </div>
          </div>

          {/* photo slot */}
          <div className="lg:col-span-2">
            <div className="relative">
              <Placeholder
                label={howItWorks.photo.label}
                tone="dark"
                className="aspect-[4/5] w-full rounded-lg shadow-lift"
              />
              <div className="absolute -bottom-5 left-5 flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 shadow-card">
                <Icon name="hardHat" size={16} className="text-clay-600" />
                <span className="text-xs font-semibold text-ink-900">{howItWorks.photo.chip}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
