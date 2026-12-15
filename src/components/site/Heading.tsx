import type { ReactNode } from "react";

import { MiniDial } from "@/components/graphics/ServiceDial";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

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
        "flex items-center gap-2.5 text-sm font-bold",
        dark ? "text-white/85" : "text-brand-blue",
        className,
      )}
    >
      <MiniDial className="size-5" dark={dark} />
      {children}
    </p>
  );
}

/** Editorial label with an index: "01 —— Expertises". */
export function Kicker({
  index,
  children,
  dark = false,
  className,
}: {
  index?: string | undefined;
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <p className={cn("kicker", dark ? "text-brand-yellow" : "text-brand-blue", className)}>
      {index && <span className="tabular-nums">{index}</span>}
      <span aria-hidden="true" className="h-px w-10 bg-current opacity-60" />
      <span className={dark ? "text-white/85" : "text-brand-navy/70"}>{children}</span>
    </p>
  );
}

interface Props {
  eyebrow?: string;
  /** Section number shown before the eyebrow, e.g. "01". */
  index?: string;
  title: string;
  body?: string;
  dark?: boolean;
  size?: "lg" | "xl";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  index,
  title,
  body,
  dark = false,
  size = "lg",
  className,
}: Props) {
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      {eyebrow &&
        (index ? (
          <Kicker index={index} dark={dark}>
            {eyebrow}
          </Kicker>
        ) : (
          <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        ))}
      <h2 className={cn("display", size === "xl" ? "display-xl" : "display-lg", eyebrow && "mt-5")}>
        {title}
      </h2>
      {body && (
        <p className={cn("mt-5 text-lg", dark ? "text-white/75" : "text-muted-foreground")}>
          {body}
        </p>
      )}
    </Reveal>
  );
}

/** Small diagnostic pill used on heroes. */
export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "mono-tag inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-2.5 py-1 whitespace-nowrap text-brand-navy shadow-sm",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-(--tint,var(--brand-blue))" />
      {children}
    </span>
  );
}
