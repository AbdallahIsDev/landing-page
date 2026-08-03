import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Small uppercase section label with a brass rule — the editorial "eyebrow"
 * that opens every section.
 */
export function Eyebrow({
  children,
  dark = false,
  className,
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-caption uppercase",
        dark ? "text-muted-dark" : "text-smoke",
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-8 bg-brass-500" />
      {children}
    </p>
  );
}
