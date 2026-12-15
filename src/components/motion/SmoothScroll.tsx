import { useLocation } from "@tanstack/react-router";
import Lenis from "lenis";
import { useEffect, useRef } from "react";

/** Smooth wheel scrolling. Touch keeps native scrolling, and reduced motion turns it off. */
export function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const pathname = useLocation({ select: (location) => location.pathname });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touch = window.matchMedia("(pointer: coarse)");
    const sync = () => {
      const enabled = !reduced.matches && !touch.matches;
      if (enabled && !lenis.current) {
        lenis.current = new Lenis({ autoRaf: true, lerp: 0.12 });
      } else if (!enabled && lenis.current) {
        lenis.current.destroy();
        lenis.current = null;
      }
    };
    sync();
    reduced.addEventListener("change", sync);
    touch.addEventListener("change", sync);
    return () => {
      reduced.removeEventListener("change", sync);
      touch.removeEventListener("change", sync);
      lenis.current?.destroy();
      lenis.current = null;
    };
  }, []);

  // Drop leftover momentum on navigation so the router's scroll position wins.
  useEffect(() => {
    lenis.current?.stop();
    lenis.current?.start();
  }, [pathname]);

  return null;
}
