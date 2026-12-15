import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.2, 0.7, 0.2, 1] as const;

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const viewport = { once: true, margin: "0px 0px -60px 0px" } as const;

const tags = {
  div: motion.div,
  ul: motion.ul,
  ol: motion.ol,
  li: motion.li,
} as const;

type Tag = keyof typeof tags;

interface Props {
  children: ReactNode;
  className?: string;
  as?: Tag;
  delay?: number;
}

/** Fades and rises once when scrolled into view. */
export function Reveal({ children, className = "", as = "div", delay = 0 }: Props) {
  const Component = tags[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.6, ease, delay }}
    >
      {children}
    </Component>
  );
}

/** Reveals its StaggerItem children one after another. */
export function Stagger({ children, className = "", as = "div", delay = 0 }: Props) {
  const Component = tags[as];
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={viewport}
      variants={{
        hidden: {},
        shown: { transition: { staggerChildren: 0.07, delayChildren: delay } },
      }}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({ children, className = "", as = "div" }: Omit<Props, "delay">) {
  const Component = tags[as];
  return (
    <Component className={className} variants={item}>
      {children}
    </Component>
  );
}
