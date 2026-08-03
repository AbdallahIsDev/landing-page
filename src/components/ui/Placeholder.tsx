import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * ASSET PLACEHOLDER — a visually intentional stand-in for any photo/
 * illustration we can't ship in code. It is NOT a gray box: it carries the
 * design system's grid pattern + hatch, a corner tag and a clear label so a
 * designer can drop a real asset in without hunting. See ASSET_MANIFEST.md
 * for sourcing guidance per asset ID.
 */
export function Placeholder({
  label,
  className,
  tone = "light",
  tag = "ASSET",
  icon,
}: {
  label: string;
  className?: string;
  tone?: "light" | "dark";
  tag?: string;
  icon?: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <div
      role="img"
      aria-label={`Placeholder — ${label}`}
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-lg border",
        dark ? "border-line-dark bg-ink-800" : "border-line bg-surface-muted",
        dark ? "bg-hatch-dark" : "bg-hatch",
        className,
      )}
    >
      {/* construction-grid underlay */}
      <div aria-hidden="true" className={cn("absolute inset-0", dark ? "bg-grid-dark" : "bg-grid-light")} />
      <div className="relative z-10 mx-4 flex max-w-[85%] flex-col items-center gap-2 text-center">
        {icon && <span className={cn("mb-1", dark ? "text-muted-dark" : "text-ink-300")}>{icon}</span>}
        <span
          className={cn(
            "rounded-full border px-3 py-1 text-[11px] font-medium tracking-wide",
            dark
              ? "border-line-dark bg-ink-900/70 text-muted-dark"
              : "border-ash bg-paper/80 text-smoke",
          )}
        >
          {label}
        </span>
      </div>
      <span
        aria-hidden="true"
        className={cn(
          "absolute right-2.5 bottom-2.5 text-[9px] font-semibold tracking-[0.2em] uppercase",
          dark ? "text-ink-500" : "text-ink-300",
        )}
      >
        {tag}
      </span>
      {/* corner ticks — subtle drafting reference marks */}
      <span aria-hidden="true" className={cn("absolute top-2 left-2 size-2 border-t-2 border-l-2", dark ? "border-ink-500" : "border-ink-200")} />
      <span aria-hidden="true" className={cn("absolute right-2 bottom-2 size-2 border-r-2 border-b-2", dark ? "border-ink-500" : "border-ink-200")} />
    </div>
  );
}
