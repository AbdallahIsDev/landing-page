import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { pricing } from "@/data/content";
import { cn } from "@/lib/cn";
import { scrollToTarget } from "@/lib/scroll";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

type Billing = "monthly" | "annual";

/**
 * Pricing — three tiers with an animated monthly/annual toggle. Framer
 * Motion owns the component-state transitions: the sliding pill highlight
 * (layoutId) and the price digit swap (AnimatePresence).
 */
export function Pricing() {
  const [billing, setBilling] = useState<Billing>("annual");

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-paper/50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="pricing-title" eyebrow={pricing.eyebrow} title={pricing.title} lede={pricing.lede} align="center" />

        {/* billing toggle */}
        <div className="mt-10 flex justify-center">
          <div role="group" aria-label="Billing period" className="relative flex items-center rounded-full border border-line bg-paper p-1 shadow-card">
            {(["monthly", "annual"] as const).map((period) => (
              <button
                key={period}
                type="button"
                aria-pressed={billing === period}
                onClick={() => setBilling(period)}
                className={cn(
                  "relative z-10 rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-200",
                  billing === period ? "text-bone" : "text-ink-600 hover:text-ink-900",
                )}
              >
                {billing === period && (
                  <motion.span
                    layoutId="billing-pill"
                    className="absolute inset-0 rounded-full bg-ink-900"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative capitalize">{period}</span>
                {period === "annual" && (
                  <span
                    className={cn(
                      "relative ml-2 rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase",
                      billing === "annual" ? "bg-clay-500 text-paper" : "bg-clay-100 text-clay-600",
                    )}
                  >
                    −23%
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* tiers */}
        <Stagger className="mt-12 grid items-stretch gap-6 lg:grid-cols-3" stagger={0.1}>
          {pricing.tiers.map((tier) => (
            <StaggerItem key={tier.name} className="h-full">
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-lg border p-8 transition-all duration-300 hover:-translate-y-1.5",
                  tier.featured
                    ? "border-clay-500 bg-paper shadow-hard-clay lg:scale-[1.03]"
                    : "border-line bg-paper shadow-card hover:shadow-lift",
                )}
              >
                {"badge" in tier && tier.badge && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-clay-500 px-4 py-1 text-[10px] font-bold tracking-[0.14em] text-paper uppercase shadow-card">
                    {tier.badge}
                  </span>
                )}

                <h3 className="font-head text-xl font-semibold text-ink-900">{tier.name}</h3>
                <p className="mt-1 text-sm text-smoke">{tier.tagline}</p>

                <div className="mt-7 flex items-end gap-2">
                  {tier.monthly === null ? (
                    <span className="font-head text-4xl font-semibold text-ink-900">Custom</span>
                  ) : (
                    <>
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={billing}
                          initial={{ y: 14, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -14, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="font-head text-5xl font-semibold tracking-tight text-ink-900 tnum"
                        >
                          ${billing === "annual" ? tier.annual : tier.monthly}
                        </motion.span>
                      </AnimatePresence>
                      <span className="pb-1.5 text-xs text-smoke">
                        / site / mo
                        {billing === "annual" && <span className="ml-1.5 text-brass-600">billed annually</span>}
                      </span>
                    </>
                  )}
                </div>

                <ul className="mt-8 flex-1 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-ink-800">
                      <Icon name="check" size={16} className="mt-0.5 text-clay-600" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  variant={tier.featured ? "clay" : "outline"}
                  className="mt-9 w-full"
                  href="#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget("#faq");
                  }}
                >
                  {tier.cta}
                </Button>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-smoke">
          {pricing.footnote}
        </p>
      </div>
    </section>
  );
}
