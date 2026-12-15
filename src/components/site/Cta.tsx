import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

import { SiteLink } from "./SiteLink";

const variants = {
  // Navy on orange: white on this orange fails AA contrast.
  primary: "shine bg-brand-orange text-brand-navy shadow-[0_12px_28px_-14px_var(--brand-orange)]",
  secondary:
    "border border-brand-navy/20 bg-white text-brand-navy hover:border-brand-blue hover:text-brand-blue",
  ghost: "border border-white/30 text-white hover:border-white hover:bg-white/10",
  whatsapp: "bg-brand-green text-brand-navy hover:brightness-105",
} as const;

export type CtaVariant = keyof typeof variants;

export const ctaClass = (variant: CtaVariant = "primary", className?: string) =>
  cn(
    "inline-flex min-h-13 cursor-pointer items-center justify-center gap-2.5 rounded-full px-6 py-3 text-center text-base leading-tight font-bold transition duration-200 active:scale-[0.98]",
    variants[variant],
    className,
  );

export function DirectionalArrow({ className }: { className?: string }) {
  return (
    <ArrowRight
      aria-hidden="true"
      className={cn("size-4.5 shrink-0 rtl:-scale-x-100", className)}
    />
  );
}

interface LinkProps extends ComponentProps<typeof SiteLink> {
  variant?: CtaVariant;
  arrow?: boolean;
}

export function CtaLink({
  variant = "primary",
  arrow = false,
  className,
  children,
  ...props
}: LinkProps) {
  return (
    <SiteLink className={ctaClass(variant, className)} {...props}>
      {children}
      {arrow && <DirectionalArrow />}
    </SiteLink>
  );
}

export function CtaAnchor({
  variant = "secondary",
  className,
  ...props
}: ComponentProps<"a"> & { variant?: CtaVariant }) {
  return <a className={ctaClass(variant, className)} {...props} />;
}
