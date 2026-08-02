import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * CSS-driven marquee (GPU-cheap translateX loop using the --animate-marquee
 * token). Pauses on hover, degrades to a static wrapped row under
 * prefers-reduced-motion. Content is duplicated for the seamless -50% loop.
 */
export function Marquee({
  children,
  className,
  duration = 38,
}: {
  children: ReactNode;
  className?: string;
  duration?: number;
}) {
  return (
    <div className={cn("group mask-fade-x relative overflow-hidden", className)}>
      <div
        className="animate-marquee flex w-max items-center group-hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:[animation:none]"
        style={{ animationDuration: `${duration}s` }}
      >
        <div className="flex shrink-0 items-center motion-reduce:hidden">{children}</div>
        <div aria-hidden="true" className="flex shrink-0 items-center motion-reduce:hidden">
          {children}
        </div>
      </div>
    </div>
  );
}
