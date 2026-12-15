import { motion, useInView, useReducedMotion, useScroll } from "framer-motion";
import { useRef } from "react";

import { MiniDial } from "@/components/graphics/ServiceDial";
import { SectionHeading } from "@/components/site/Heading";
import { pad } from "@/lib/spotlight";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow?: string;
  index?: string;
  title: string;
  steps: { title: string; body?: string }[];
  className?: string;
}

function Step({ step, number, last }: { step: Props["steps"][number]; number: number; last: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const active = useInView(ref, { margin: "-42% 0px -42% 0px" });
  return (
    <li ref={ref} className="relative flex gap-5 pb-10 md:gap-8 md:pb-14">
      {!last && <span aria-hidden="true" className="absolute start-8 top-16 bottom-0 w-px bg-border" />}
      <MiniDial number={number} className="relative size-16" />
      <div
        className={cn(
          "flex-1 rounded-[1.5rem] border p-6 transition-all duration-500 md:p-8",
          active
            ? "border-(--tint,var(--brand-blue)) bg-white shadow-[0_24px_60px_-30px_color-mix(in_oklab,var(--tint,var(--brand-blue))_60%,transparent)]"
            : "border-border bg-white/60",
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl leading-snug font-extrabold md:text-2xl">{step.title}</h3>
          <span
            aria-hidden="true"
            className={cn(
              "numeral hidden text-5xl transition-opacity duration-500 md:block md:text-6xl",
              active ? "opacity-100" : "opacity-40",
            )}
          >
            {pad(number)}
          </span>
        </div>
        {step.body && <p className="mt-3 max-w-lg text-lg text-muted-foreground">{step.body}</p>}
      </div>
    </li>
  );
}

/** Sticky heading with a scroll progress bar; each step lights up as it crosses the middle of the screen. */
export function Process({ eyebrow, index, title, steps, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });

  return (
    <section className={cn("section-y", className)}>
      <div ref={ref} className="wrap grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading {...(eyebrow ? { eyebrow } : {})} {...(index ? { index } : {})} title={title} />
          <div className="mt-10 hidden max-w-xs lg:block">
            <div className="h-1.5 overflow-hidden rounded-full bg-border">
              <motion.div
                className="h-full origin-left rounded-full bg-(--tint,var(--brand-blue)) rtl:origin-right"
                style={reduced ? {} : { scaleX: scrollYProgress }}
              />
            </div>
            <p className="mono-tag mt-3 text-muted-foreground">
              {pad(1)} — {pad(steps.length)}
            </p>
          </div>
        </div>
        <ol>
          {steps.map((step, i) => (
            <Step key={step.title} step={step} number={i + 1} last={i === steps.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}
