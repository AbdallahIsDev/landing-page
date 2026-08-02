import { cn } from "@/lib/cn";

/**
 * Keystone brand mark — an arch keystone with a seated block, drawn in the
 * same stroke-rounded language as the icon system (24×24, 1.75 stroke).
 */
export function LogoMark({ className, strokeWidth = 1.75 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("size-6", className)}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* arch */}
      <path d="M4.5 19.5V10a7.5 7.5 0 0 1 15 0v9.5" />
      {/* keystone */}
      <path d="M8.5 19.5V10.5a3.5 3.5 0 0 1 7 0v9" />
      {/* seated base */}
      <path d="M4.5 19.5h15" strokeLinecap="round" />
      <path d="M7.5 19.5h9" opacity={0.55} />
    </svg>
  );
}

/** Lockup: mark + wordmark, used in nav and footer. */
export function Logo({
  className,
  dark = false,
  compact = false,
}: {
  className?: string;
  dark?: boolean;
  compact?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className={cn("grid size-9 place-items-center rounded-sm", dark ? "bg-bone text-ink-900" : "bg-ink-900 text-clay-400")}>
        <LogoMark className="size-5" strokeWidth={2} />
      </span>
      {!compact && (
        <span className={cn("font-head text-lg font-bold tracking-tight", dark ? "text-bone" : "text-ink-900")}>
          KEYSTONE
        </span>
      )}
    </span>
  );
}
