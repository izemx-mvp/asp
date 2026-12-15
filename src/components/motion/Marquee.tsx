import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface Props {
  items: ReactNode[];
  className?: string;
  /** Classes for each item. */
  itemClassName?: string;
  /** Drawn between items. */
  separator?: ReactNode;
  /** Seconds for one loop. */
  speed?: number;
  label?: string;
}

/** Infinite ticker. The first copy is the readable list; the repeats are hidden from assistive tech. */
export function Marquee({ items, className, itemClassName, separator, speed = 38, label }: Props) {
  const copy = (hidden: boolean, key: number) => (
    <ul
      key={key}
      aria-hidden={hidden || undefined}
      aria-label={hidden ? undefined : label}
      className="flex shrink-0 items-center"
    >
      {items.map((item, index) => (
        <li key={index} className={cn("flex shrink-0 items-center", itemClassName)}>
          {item}
          {separator}
        </li>
      ))}
    </ul>
  );
  return (
    <div className={cn("marquee", className)}>
      <div className="marquee-track" style={{ animationDuration: `${speed}s` }}>
        {copy(false, 0)}
        {copy(true, 1)}
        {copy(true, 2)}
        {copy(true, 3)}
      </div>
    </div>
  );
}
