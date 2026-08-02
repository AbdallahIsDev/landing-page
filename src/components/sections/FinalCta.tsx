import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { finalCta } from "@/data/content";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

/** Zod schema — the single source of truth for the lead-capture form. */
const playbookSchema = z.object({
  email: z.email("Enter a valid work email — we send the playbook there."),
});
type PlaybookForm = z.infer<typeof playbookSchema>;

/**
 * Final CTA — a full-bleed ink band distinct from the hero. Left: display
 * headline. Right: a paper card with the validated lead-capture form
 * (React Hook Form + Zod) and an animated success state.
 */
export function FinalCta() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PlaybookForm>({
    resolver: zodResolver(playbookSchema),
    mode: "onBlur",
  });

  const onSubmit = (_data: PlaybookForm) => {
    // In production this posts to the team's CRM endpoint (see README).
    setSubmitted(true);
  };

  return (
    <section aria-labelledby="cta-title" className="grain relative overflow-clip bg-ink-950 py-24 text-bone lg:py-32">
      {/* giant outlined watermark — clipped at the band's bottom edge */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 font-head text-[22vw] leading-none font-bold whitespace-nowrap text-outline-bone opacity-60 select-none lg:text-[16rem]"
      >
        KEYSTONE
      </p>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Eyebrow dark>{finalCta.eyebrow}</Eyebrow>
          <h2 id="cta-title" className="mt-4 font-head text-display font-semibold text-balance">
            Your next project can be the one that{" "}
            <span className="text-clay-400">goes right.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lead text-muted-dark">{finalCta.lede}</p>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            {["14-page playbook", "30-day pilot on your real project", "Free forever for subs"].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-ink-100">
                <Icon name="check" size={15} className="text-clay-400" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-lg border border-line-dark bg-paper p-8 text-ink-900 shadow-hard-bone">
            <AnimatePresence mode="wait" initial={false}>
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-start gap-4"
                  role="status"
                >
                  <span className="grid size-12 place-items-center rounded-full bg-clay-100 text-clay-600">
                    <Icon name="check" size={24} />
                  </span>
                  <h3 className="font-head text-h3 font-semibold">{finalCta.success.title}</h3>
                  <p className="text-sm leading-relaxed text-smoke">{finalCta.success.copy}</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  aria-label="Get the field playbook"
                >
                  <h3 className="font-head text-h3 font-semibold">Get the Field Playbook</h3>
                  <div className="mt-6">
                    <label htmlFor="cta-email" className="text-xs font-semibold tracking-wide text-ink-700 uppercase">
                      Work email
                    </label>
                    <input
                      id="cta-email"
                      type="email"
                      autoComplete="email"
                      placeholder={finalCta.placeholder}
                      aria-invalid={errors.email ? true : undefined}
                      aria-describedby={errors.email ? "cta-email-error" : undefined}
                      className="mt-2 w-full rounded-sm border border-line bg-surface-muted/50 px-4 py-3.5 text-sm text-ink-900 transition-colors placeholder:text-ink-300 focus:border-clay-500 focus:bg-paper focus:outline-none"
                      {...register("email")}
                    />
                    <AnimatePresence>
                      {errors.email && (
                        <motion.p
                          id="cta-email-error"
                          role="alert"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-2 text-xs font-medium text-clay-600"
                        >
                          {errors.email.message}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  <Button type="submit" variant="clay" size="lg" className="mt-6 w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Sending…" : finalCta.submit}
                  </Button>
                  <p className="mt-4 text-center text-[11px] leading-relaxed text-smoke">{finalCta.micro}</p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
