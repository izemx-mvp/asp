import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { Reveal } from "@/components/motion/Reveal";
import { CtaLink } from "@/components/site/Cta";
import { Kicker, Tag } from "@/components/site/Heading";
import { Photo } from "@/components/site/Photo";
import { pagePaths, useCopy } from "@/i18n";
import { cn } from "@/lib/utils";

/** Split tagline, photo with drifting report thumbnails. */
export function SavTeaser() {
  const { copy } = useCopy();
  const { sav, partnershipPage, ui } = copy;
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-10%", "10%"]);
  const lines = partnershipPage.title.split(/(?<=\.)\s+/);

  return (
    <section ref={ref} className="on-dark relative overflow-hidden bg-brand-navy text-white">
      <div className="grid lg:min-h-[44rem] lg:grid-cols-2">
        <div className="relative min-h-[26rem] overflow-hidden">
          <motion.div style={{ y }} className="absolute -inset-y-[12%] inset-x-0">
            <Photo id="hero-partenariat" className="h-full w-full" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-brand-navy rtl:lg:bg-gradient-to-l" />
          <ul className="absolute start-5 bottom-5 flex gap-2 md:start-8 md:bottom-8">
            {([1, 2, 3, 4] as const).map((n, i) => (
              <motion.li
                key={n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className={cn(i % 2 === 1 && "-translate-y-3")}
              >
                <Photo
                  id={`report-${n}`}
                  className="aspect-square w-16 rounded-xl border-2 border-white shadow-xl md:w-20"
                />
              </motion.li>
            ))}
          </ul>
          <Tag className="absolute end-5 top-5 md:end-8 md:top-8">{ui.tags.followUp}</Tag>
        </div>

        <div className="flex items-center px-[clamp(1.25rem,4vw,2.5rem)] py-16 lg:px-16 lg:py-24">
          <div className="max-w-xl">
            <Kicker dark>{sav.eyebrow}</Kicker>
            <h2 className="display display-xl mt-7">
              {lines.map((line, i) => (
                <motion.span
                  key={line}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className={cn("block", i === lines.length - 1 && "text-brand-yellow")}
                >
                  {line}
                </motion.span>
              ))}
            </h2>
            <Reveal delay={0.3}>
              <p className="mt-7 text-xl font-bold">{sav.title}</p>
              <p className="mt-3 text-lg text-white/75">{sav.body}</p>
              <div className="mt-9 flex flex-col items-start gap-4">
                <CtaLink to={pagePaths.partnership} arrow>
                  {sav.button}
                </CtaLink>
                <p className="text-sm text-white/70">{sav.note}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
