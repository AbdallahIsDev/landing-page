import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { navLinks } from "@/data/content";
import { scrollToTarget, lockScroll, unlockScroll } from "@/lib/scroll";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/LogoMark";

/**
 * Sticky, scroll-aware nav: transparent over the hero, then gains a bone
 * backdrop + hairline + shrinks. Mobile menu is a full-screen ink panel with
 * staggered link entrances; body scroll is locked while open.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll + focus management while the mobile menu is open.
  useEffect(() => {
    if (menuOpen) {
      lockScroll();
      closeBtnRef.current?.focus();
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("keydown", onKey);
        unlockScroll();
      };
    }
  }, [menuOpen]);

  const goTo = useCallback((href: string) => {
    setMenuOpen(false);
    // Let the menu exit animation start before scrolling.
    requestAnimationFrame(() => scrollToTarget(href));
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        menuOpen
          ? "border-b border-line-dark bg-ink-950 text-bone"
          : scrolled
            ? "border-b border-line bg-bone/90 shadow-[0_1px_0_rgb(23_21_15/0.03)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Main"
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-300 sm:px-8",
          scrolled ? "h-16" : "h-20",
        )}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            goTo("#top");
          }}
          aria-label="Keystone — back to top"
          className="rounded-sm focus-visible:outline-2 focus-visible:outline-clay-500"
        >
          <Logo />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(link.href);
                }}
                className="link-underline text-sm font-medium text-ink-700 transition-colors hover:text-clay-600"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault();
              goTo("#pricing");
            }}
            className="text-sm font-medium text-ink-700 transition-colors hover:text-clay-600"
          >
            Sign in
          </a>
          <Button size="sm" onClick={() => goTo("#pricing")}>
            Start free trial
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          ref={closeBtnRef}
          type="button"
          className={cn(
            "grid size-10 place-items-center rounded-sm border transition-colors lg:hidden",
            menuOpen
              ? "border-line-dark bg-ink-900 text-bone hover:text-clay-400"
              : "border-line bg-paper text-ink-900 hover:border-clay-500 hover:text-clay-600",
          )}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <Icon name={menuOpen ? "close" : "menu"} size={20} />
        </button>
      </nav>

      {/* Mobile menu — slides in beneath the (now dark) header bar */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            data-lenis-prevent
            className="fixed inset-0 top-0 z-40 flex flex-col bg-ink-950 text-bone lg:hidden"
            initial={reduce ? false : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduce ? 0.2 : 0.45, ease: [0.76, 0, 0.24, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            {/* top spacer matching nav height */}
            <div className="h-20" />
            <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 pb-10 pt-6">
              <ul className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={reduce ? false : { opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reduce ? 0 : 0.15 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        goTo(link.href);
                      }}
                      className="group flex items-center justify-between border-b border-line-dark py-5 font-head text-3xl font-semibold tracking-tight transition-colors hover:text-clay-400"
                    >
                      {link.label}
                      <Icon
                        name="arrowUpRight"
                        size={24}
                        className="text-ink-500 transition-all duration-300 group-hover:translate-x-1 group-hover:text-clay-400"
                      />
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduce ? 0 : 0.45, duration: 0.5 }}
                className="mt-10"
              >
                <Button variant="onDark" size="lg" className="w-full" onClick={() => goTo("#pricing")}>
                  Start free trial
                </Button>
                <p className="mt-6 text-center text-xs tracking-wide text-muted-dark">
                  Est. 2019 — built on real jobsites
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
