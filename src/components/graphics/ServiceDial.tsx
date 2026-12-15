import { motion, useReducedMotion } from "framer-motion";

import { DrawPath } from "@/components/motion/DrawPath";
import { cn } from "@/lib/utils";

// Rounded so server and browser print identical coordinates.
const round = (n: number) => Math.round(n * 100) / 100;

const point = (center: number, radius: number, degrees: number): [number, number] => {
  const angle = (degrees * Math.PI) / 180;
  return [round(center + radius * Math.cos(angle)), round(center + radius * Math.sin(angle))];
};

const arc = (center: number, radius: number, from: number, to: number) => {
  const [x1, y1] = point(center, radius, from);
  const [x2, y2] = point(center, radius, to);
  return `M${x1} ${y1}A${radius} ${radius} 0 ${to - from > 180 ? 1 : 0} 1 ${x2} ${y2}`;
};

const ticks = Array.from({ length: 49 }, (_, index) => {
  const degrees = 110 + index * 6;
  const major = index % 6 === 0;
  const [x1, y1] = point(200, 160, degrees);
  const [x2, y2] = point(200, major ? 138 : 149, degrees);
  return { x1, y1, x2, y2, major };
});

/** The brand dial: logo clock arcs, ticks in sequence, then the checkmark. */
export function ServiceDial({ className, dark = false }: { className?: string; dark?: boolean }) {
  const reduced = useReducedMotion();
  const line = dark ? "white" : "var(--brand-blue)";
  return (
    <svg viewBox="0 0 400 400" className={cn("overflow-visible", className)} aria-hidden="true">
      <circle cx="200" cy="200" r="122" fill={dark ? "oklch(1 0 0 / 6%)" : "white"} />
      <circle
        cx="200"
        cy="200"
        r="196"
        fill="none"
        stroke={line}
        strokeOpacity="0.3"
        strokeWidth="1.5"
        strokeDasharray="2 9"
        className="service-ring"
        style={{ transformOrigin: "200px 200px" }}
      />
      <DrawPath d={arc(200, 180, 110, 398)} stroke={line} strokeWidth="7" duration={1.3} />
      {ticks.map((tick, index) => (
        <motion.line
          key={index}
          x1={tick.x1}
          y1={tick.y1}
          x2={tick.x2}
          y2={tick.y2}
          stroke={tick.major ? line : dark ? "white" : "var(--brand-navy)"}
          strokeOpacity={tick.major ? 1 : 0.35}
          strokeWidth={tick.major ? 5 : 2.5}
          strokeLinecap="round"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={reduced ? { duration: 0 } : { delay: 0.3 + index * 0.022, duration: 0.15 }}
        />
      ))}
      <DrawPath
        d={arc(200, 122, 150, 360)}
        stroke="var(--brand-yellow)"
        strokeWidth="5"
        delay={0.6}
        duration={1}
      />
      <DrawPath
        d="M143 198 L188 246 L262 150"
        stroke={dark ? "var(--brand-yellow)" : "var(--brand-blue)"}
        strokeWidth="22"
        delay={1.45}
        duration={0.5}
      />
    </svg>
  );
}

const miniTicks = Array.from({ length: 9 }, (_, index) => {
  const degrees = 120 + index * 30;
  const [x1, y1] = point(32, 23.5, degrees);
  const [x2, y2] = point(32, 20.5, degrees);
  return `M${x1} ${y1}L${x2} ${y2}`;
}).join("");

/** Small dial for process steps (with a number) and section eyebrows (with the checkmark). */
export function MiniDial({
  number,
  className,
  dark = false,
}: {
  number?: number;
  className?: string;
  dark?: boolean;
}) {
  const line = dark ? "var(--brand-yellow)" : "var(--tint, var(--brand-blue))";
  return (
    <svg viewBox="0 0 64 64" className={cn("shrink-0", className)} aria-hidden="true">
      {number !== undefined && (
        <circle cx="32" cy="32" r="31" fill={dark ? "var(--brand-navy)" : "white"} />
      )}
      <DrawPath
        d={arc(32, 28.5, 110, 398)}
        stroke={line}
        strokeWidth={number === undefined ? 5 : 3}
        duration={0.8}
      />
      {number === undefined ? (
        <DrawPath
          d="M21 32 L30 41 L45 22"
          stroke={line}
          strokeWidth="7"
          delay={0.5}
          duration={0.3}
        />
      ) : (
        <>
          <path d={miniTicks} stroke={line} strokeOpacity="0.5" strokeWidth="1.5" />
          <text
            x="32"
            y="39.5"
            textAnchor="middle"
            fontSize="21"
            fontWeight="800"
            fill={dark ? "white" : "var(--brand-navy)"}
          >
            {number}
          </text>
        </>
      )}
    </svg>
  );
}
