import { motion, useReducedMotion, type SVGMotionProps } from "framer-motion";

interface Props extends Omit<SVGMotionProps<SVGPathElement>, "initial" | "animate" | "transition"> {
  d: string;
  delay?: number;
  duration?: number;
}

/** An SVG stroke that draws itself once in view, or is simply there with reduced motion. */
export function DrawPath({ delay = 0, duration = 1, ...props }: Props) {
  const reduced = useReducedMotion();
  return (
    <motion.path
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={
        reduced
          ? { duration: 0 }
          : {
              pathLength: { delay, duration, ease: [0.6, 0, 0.2, 1] },
              opacity: { delay, duration: 0.01 },
            }
      }
    />
  );
}
