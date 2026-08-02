import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "@/components/ui/Icon";

/**
 * Button — one component language for every CTA on the page.
 *
 * Variants share the hard-offset shadow motif: the button "stamps" down on
 * press and lifts with a slightly larger offset on hover. All variants keep
 * the same radius, weight and vertical rhythm so the page reads as one system.
 */

type Variant = "primary" | "clay" | "outline" | "onDark" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  iconPosition?: "left" | "right";
  children: ReactNode;
  /** Render as an anchor (in-page or external) without losing the button language. */
  href?: string;
  type?: "button" | "submit" | "reset";
}

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-sm font-semibold " +
  "transition-all duration-200 ease-out select-none " +
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-clay-500 " +
  "disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-ink-900 text-bone shadow-hard hover:bg-ink-800 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#17150f] active:translate-x-0 active:translate-y-0 active:shadow-[3px_3px_0_0_#17150f]",
  clay:
    "bg-clay-500 text-paper shadow-hard-clay hover:bg-clay-600 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#c94e1d] active:translate-x-0 active:translate-y-0 active:shadow-[3px_3px_0_0_#c94e1d]",
  outline:
    "border border-ink-900/80 bg-transparent text-ink-900 hover:bg-ink-900 hover:text-bone",
  onDark:
    "bg-bone text-ink-900 shadow-hard-bone hover:bg-clay-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#f4efe5] active:translate-x-0 active:translate-y-0 active:shadow-[3px_3px_0_0_#f4efe5]",
  ghost: "text-ink-900 hover:text-clay-600 underline-offset-4 hover:underline",
};

const sizes: Record<Size, string> = {
  sm: "px-3.5 py-2 text-[13px]",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-[15px]",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", icon, iconPosition = "right", className, children, href, type = "button", ...rest },
  ref,
) {
  const classes = cn(base, variants[variant], sizes[size], className);

  const inner = (
    <>
      {icon && iconPosition === "left" && <Icon name={icon} size={size === "lg" ? 18 : 16} />}
      {children}
      {(icon || variant === "ghost") && iconPosition === "right" && (
        <Icon
          name={icon ?? "arrowUpRight"}
          size={size === "lg" ? 18 : 16}
          className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {inner}
      </a>
    );
  }
  return (
    <button ref={ref} type={type} className={classes} {...rest}>
      {inner}
    </button>
  );
});
