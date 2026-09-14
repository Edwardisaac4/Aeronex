import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "on-dark"
  | "on-dark-outline";

// 48px tall, 28px horizontal padding, square. The square corner is the loudest single signal
// of the reference system and the reason these no longer carry a radius.
//
// Mint is a fill, never a label: #77ffaa on white is 1.25:1. `primary` therefore puts navy text
// on a mint plate (12.5:1), and the light-surface variants keep navy or accent-deep text.
const BASE =
  "inline-flex h-12 items-center justify-center gap-2.5 px-7 font-display text-label-caps uppercase transition-colors duration-200";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-accent text-navy hover:bg-accent-dim",
  secondary:
    "border border-navy bg-transparent text-navy hover:bg-navy hover:text-white",
  tertiary:
    "h-auto px-0 text-navy underline decoration-accent-deep decoration-2 underline-offset-4 hover:text-accent-deep",
  // On a navy section the outline has to come off the accent — a navy border is invisible there.
  "on-dark": "bg-accent text-navy hover:bg-white",
  "on-dark-outline":
    "border border-white/30 bg-transparent text-white hover:border-accent hover:text-accent",
};

const DISABLED: Record<ButtonVariant, string> = {
  primary: "bg-surface-10 text-ink-muted cursor-not-allowed",
  secondary:
    "border border-outline-variant bg-transparent text-ink-muted cursor-not-allowed",
  tertiary:
    "h-auto px-0 text-ink-muted underline decoration-outline-variant decoration-2 underline-offset-4 cursor-not-allowed",
  "on-dark": "bg-navy-80 text-navy-70 cursor-not-allowed",
  "on-dark-outline":
    "border border-white/15 bg-transparent text-white/40 cursor-not-allowed",
};

type CommonProps = {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
};

type Props = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    /** Present means this renders a Link. A disabled button never renders a Link. */
    href?: string;
  };

export function Button({
  variant = "primary",
  className,
  children,
  href,
  disabled,
  type = "button",
  ...rest
}: Props) {
  const classes = cn(BASE, disabled ? DISABLED[variant] : VARIANTS[variant], className);

  if (href && !disabled) {
    // An external or protocol link (tel:, https:, wa.me) must not go through the router.
    const external = /^(https?:|tel:|mailto:)/.test(href);
    if (external) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}
