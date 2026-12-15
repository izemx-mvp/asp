import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { Kicker } from "@/components/site/Heading";
import { Photo } from "@/components/site/Photo";
import { useCopy } from "@/i18n";

/** Key figures over a workshop photo that drifts with the scroll. */
export function Stats() {
  const { copy } = useCopy();
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-8%", "8%"]);

  return (
    <section className="px-3 md:px-5">
      <div
        ref={ref}
        className="on-dark relative overflow-hidden rounded-[2rem] bg-brand-navy text-white"
      >
        <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
          <Photo id="about-hero" className="h-full w-full" />
        </motion.div>
        <div className="photo-shade-side absolute inset-0" />
        <div className="absolute inset-0 bg-brand-navy/35" />

        <div className="wrap relative grid gap-14 py-16 md:py-24 lg:grid-cols-[1fr_1.25fr] lg:items-end">
          <Reveal>
            <Kicker dark>{copy.stats.eyebrow}</Kicker>
            <h2 className="display display-lg mt-5 max-w-lg">{copy.stats.title}</h2>
          </Reveal>
          <dl className="grid grid-cols-2 gap-3">
            {copy.stats.items.map((item, index) => (
              <Reveal
                key={item.label}
                delay={index * 0.08}
                className="flex flex-col-reverse justify-end rounded-3xl border border-white/15 bg-brand-navy/70 p-5 md:p-7"
              >
                <dt className="mt-3 font-semibold text-white/80">{item.label}</dt>
                <dd className="text-6xl leading-none font-extrabold text-brand-yellow md:text-8xl">
                  <CountUp value={Number(item.value)} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
