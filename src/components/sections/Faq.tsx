import { useState } from "react";
import { faq } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AccordionItem } from "@/components/ui/AccordionItem";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

/** FAQ — single-open accordion, keyboard navigable (see AccordionItem). */
export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-bone py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="faq-title" eyebrow={faq.eyebrow} title={faq.title} />

            {/* closer card */}
            <Reveal className="mt-10" delay={0.1}>
              <div className="rounded-lg border border-line-dark bg-ink-900 p-7 text-bone shadow-card">
                <div className="flex size-11 items-center justify-center rounded-sm bg-clay-500/15 text-clay-400">
                  <Icon name="headset" size={22} />
                </div>
                <h3 className="mt-5 font-head text-lg font-semibold">{faq.closer.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-dark">{faq.closer.copy}</p>
                <a
                  href="#top"
                  onClick={(e) => e.preventDefault()}
                  className="link-underline mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-clay-400"
                >
                  {faq.closer.link}
                  <Icon name="arrowUpRight" size={15} />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal className="border-t border-line" delay={0.05}>
              {faq.items.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  index={i}
                  question={item.q}
                  answer={item.a}
                  open={openIndex === i}
                  onToggle={(idx) => setOpenIndex(openIndex === idx ? null : idx)}
                />
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
