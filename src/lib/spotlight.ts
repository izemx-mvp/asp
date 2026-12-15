import type { PointerEvent } from "react";

/** Feeds the cursor position to the .spotlight glow. */
export function trackSpotlight(event: PointerEvent<HTMLElement>) {
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  target.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

/** "01", "02"… */
export const pad = (n: number) => String(n).padStart(2, "0");
