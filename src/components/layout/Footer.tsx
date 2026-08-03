import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { footer, brand } from "@/data/content";
import { scrollToTarget } from "@/lib/scroll";
import { Logo } from "@/components/ui/LogoMark";
import { Icon, type IconName } from "@/components/ui/Icon";

const socialIcons: Record<(typeof footer.socials)[number], IconName> = {
  instagram: "instagram",
  linkedin: "linkedin",
  youtube: "youtube",
  twitter: "twitter",
};

/** Sitemap footer: brand + newsletter, four link columns, legal bar. */
export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim().length > 3) setSubscribed(true);
  };

  return (
    <footer className="bg-ink-950 text-bone" aria-label="Footer">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-8">
        {/* Top: brand + newsletter */}
        <div className="grid gap-12 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo dark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-dark">{footer.blurb}</p>
            <ul className="mt-6 flex items-center gap-3">
              {footer.socials.map((s) => (
                <li key={s}>
                  <a
                    href="#top"
                    onClick={(e) => e.preventDefault()}
                    aria-label={`Keystone on ${s}`}
                    className="grid size-10 place-items-center rounded-sm border border-line-dark text-muted-dark transition-all hover:-translate-y-0.5 hover:border-clay-500 hover:text-clay-400"
                  >
                    <Icon name={socialIcons[s]} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 lg:col-start-7">
            <p className="text-caption uppercase text-brass-400">Field Notes</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-dark">{footer.newsletter.copy}</p>
            <form onSubmit={onSubmit} className="mt-5" aria-label="Newsletter signup">
              <label htmlFor="footer-email" className="sr-only">
                Work email
              </label>
              <div className="flex overflow-hidden rounded-sm border border-line-dark bg-ink-900 focus-within:border-clay-500">
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={footer.newsletter.placeholder}
                  className="w-full bg-transparent px-4 py-3 text-sm text-bone placeholder:text-ink-500 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label={footer.newsletter.buttonLabel}
                  className="grid w-12 shrink-0 place-items-center bg-clay-500 text-paper transition-colors hover:bg-clay-600"
                >
                  <Icon name="arrowRight" size={18} />
                </button>
              </div>
              <AnimatePresence>
                {subscribed && (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-3 flex items-center gap-2 text-xs text-brass-300"
                  >
                    <Icon name="check" size={14} /> {footer.newsletter.success}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-10 border-t border-line-dark pt-12 md:grid-cols-4">
          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-caption uppercase text-muted-dark">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#top"
                      onClick={(e) => e.preventDefault()}
                      className="text-sm text-ink-300 transition-colors hover:text-clay-400"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Legal bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-line-dark pt-8 text-xs text-ink-500 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {brand.legalName}. {footer.bottom.rights}
          </p>
          <p className="text-brass-400">{footer.bottom.line}</p>
          <div className="flex items-center gap-4">
            <p className="hidden md:block">{brand.offices.join(" · ")}</p>
            <button
              type="button"
              onClick={() => scrollToTarget("#top")}
              className="group flex items-center gap-2 font-medium text-ink-300 transition-colors hover:text-clay-400"
            >
              Back to top
              <span className="grid size-8 place-items-center rounded-full border border-line-dark transition-all group-hover:-translate-y-0.5 group-hover:border-clay-500">
                <Icon name="arrowUpRight" size={14} className="-rotate-45" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
