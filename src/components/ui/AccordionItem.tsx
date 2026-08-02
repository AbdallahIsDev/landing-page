import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";

/**
 * Accessible accordion (FAQ). Height animates via Framer Motion; the whole
 * row is a <button> with aria-expanded / aria-controls wired up. Keyboard
 * operable natively; reduced-motion users get an instant toggle.
 */
export function AccordionItem({
  question,
  answer,
  index,
  open,
  onToggle,
}: {
  question: string;
  answer: string;
  index: number;
  open: boolean;
  onToggle: (index: number) => void;
}) {
  const reduce = useReducedMotion();
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [focusedByKey, setFocusedByKey] = useState(false);

  // Keyboard navigation: ArrowDown/ArrowUp move between buttons.
  useEffect(() => {
    const el = buttonRef.current;
    if (!el) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const items = Array.from(
        document.querySelectorAll<HTMLButtonElement>("[data-faq-button]"),
      );
      const i = items.indexOf(el);
      if (e.key === "ArrowDown" && i < items.length - 1) {
        e.preventDefault();
        setFocusedByKey(true);
        items[i + 1]?.focus();
      } else if (e.key === "ArrowUp" && i > 0) {
        e.preventDefault();
        setFocusedByKey(true);
        items[i - 1]?.focus();
      } else if (e.key === "Home") {
        e.preventDefault();
        items[0]?.focus();
      } else if (e.key === "End") {
        e.preventDefault();
        items[items.length - 1]?.focus();
      }
    };
    el.addEventListener("keydown", onKeyDown);
    return () => el.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className={cn("border-b", open ? "border-ink-900/60" : "border-line")}>
      <h3>
        <button
          ref={buttonRef}
          id={buttonId}
          data-faq-button
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => onToggle(index)}
          className={cn(
            "group flex w-full items-center justify-between gap-6 py-5 text-left transition-colors",
            open ? "text-ink-900" : "text-ink-800 hover:text-clay-600",
            focusedByKey && "outline-2 outline-offset-2 outline-clay-500",
          )}
        >
          <span className="text-h3 font-head font-medium">{question}</span>
          <span
            className={cn(
              "flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
              open
                ? "rotate-180 border-clay-500 bg-clay-500 text-paper"
                : "border-line bg-paper text-ink-600 group-hover:border-clay-500 group-hover:text-clay-500",
            )}
          >
            <Icon name="chevronDown" size={16} />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.32, 0.72, 0, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-6 text-base leading-relaxed text-smoke">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
