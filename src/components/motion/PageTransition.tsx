import { useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Fades each new page in with an 8px slide from the inline-start side.
 * There is no exit animation on purpose: the router swaps the <Outlet /> content immediately,
 * so an exiting wrapper would show the next page fading out. The first page is never hidden,
 * which keeps server-rendered content visible before hydration.
 */
export function PageTransition({ children, rtl }: { children: ReactNode; rtl: boolean }) {
  const pathname = useLocation({ select: (location) => location.pathname });
  const first = useRef(true);
  useEffect(() => {
    first.current = false;
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        key={pathname}
        initial={first.current ? false : { opacity: 0, x: rtl ? 8 : -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
