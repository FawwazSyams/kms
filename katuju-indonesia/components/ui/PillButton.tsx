import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type PillVariant =
  | "spice"
  | "deep"
  | "wa"
  | "warm"
  | "outline"
  | "outlineLight"
  | "gold";

interface BaseProps {
  variant?: PillVariant;
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  className?: string;
}

const variantClasses: Record<PillVariant, string> = {
  spice:
    "bg-spice-700 text-white hover:bg-spice-600 shadow-[0_8px_20px_-8px_rgba(154,43,29,0.55)]",
  deep:
    "bg-gold-900 text-white hover:bg-gold-700 shadow-[0_8px_20px_-8px_rgba(74,52,16,0.45)]",
  wa:
    "bg-wa-600 text-white hover:bg-wa-700 shadow-[0_8px_20px_-8px_rgba(29,122,82,0.5)]",
  warm:
    "bg-surface-warm text-gold-900 hover:bg-surface-sand border border-black/8",
  outline:
    "bg-transparent text-gold-900 border border-gold-900/20 hover:bg-surface-warm hover:border-gold-900/35",
  outlineLight:
    "bg-white/10 text-white border border-white/25 hover:bg-white/18",
  gold:
    "bg-gold-400 text-gold-950 hover:bg-[#dec082]",
};

const sizeClasses = {
  sm: "min-h-10 px-4 text-[0.8125rem] gap-1.5",
  md: "min-h-11 px-5 text-sm gap-2",
  lg: "min-h-12 px-6 text-[0.9375rem] gap-2.5",
};

export function getPillClassName(
  variant: PillVariant = "spice",
  size: "sm" | "md" | "lg" = "md",
  className?: string
) {
  return cn(
    "inline-flex items-center justify-center rounded-full font-semibold leading-none whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] disabled:opacity-55 disabled:cursor-not-allowed",
    variantClasses[variant],
    sizeClasses[size],
    className
  );
}

interface PillLinkProps extends BaseProps {
  href: string;
  external?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

export function PillLink({
  href,
  external,
  variant = "spice",
  size = "md",
  children,
  className,
  onClick,
  ariaLabel,
}: PillLinkProps) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        aria-label={ariaLabel}
        className={getPillClassName(variant, size, className)}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      className={getPillClassName(variant, size, className)}
    >
      {children}
    </Link>
  );
}

interface PillButtonProps extends BaseProps {
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

export function PillButton({
  type = "button",
  disabled,
  variant = "spice",
  size = "md",
  children,
  className,
  onClick,
  ariaLabel,
}: PillButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className={getPillClassName(variant, size, className)}
    >
      {children}
    </button>
  );
}
