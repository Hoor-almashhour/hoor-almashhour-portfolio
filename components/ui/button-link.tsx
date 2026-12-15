import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-signal text-bg hover:bg-signal-bright shadow-[0_0_0_1px_var(--color-signal),0_0_28px_-6px_var(--color-signal)] light:shadow-[0_1px_2px_rgba(4,120,87,0.2),0_10px_24px_-12px_rgba(4,120,87,0.55)]",
  secondary:
    "border border-line-strong bg-panel/60 text-fg hover:border-signal/60 hover:text-signal",
  ghost: "text-muted hover:text-signal",
};

export const buttonClasses = (variant: Variant = "primary", className?: string) =>
  cn(
    "group inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 font-mono text-sm font-medium tracking-wide uppercase transition-[background-color,border-color,color,box-shadow,transform] duration-200 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    className,
  );

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: Variant;
  children: ReactNode;
  external?: boolean;
};

/** Anchor styled as a button. External links open safely in a new tab. */
export function ButtonLink({ href, variant = "primary", external, className, children, ...props }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={buttonClasses(variant, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}
