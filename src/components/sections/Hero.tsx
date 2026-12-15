import { motion } from "framer-motion";
import { useState } from "react";

import { DeviceArt } from "@/components/graphics/DeviceArt";
import { MiniDial, ServiceDial } from "@/components/graphics/ServiceDial";
import { DrawPath } from "@/components/motion/DrawPath";
import { Marquee } from "@/components/motion/Marquee";
import { CtaLink, DirectionalArrow } from "@/components/site/Cta";
import { Eyebrow } from "@/components/site/Heading";
import { Photo } from "@/components/site/Photo";
import { SiteLink } from "@/components/site/SiteLink";
import { services } from "@/data/services";
import { pagePaths, useCopy } from "@/i18n";
import { pad } from "@/lib/spotlight";
import { cn } from "@/lib/utils";

const ease = [0.2, 0.7, 0.2, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

export function Hero() {
  const { copy } = useCopy();
  const { hero, ui } = copy;
  const [active, setActive] = useState(0);
  const words = hero.highlight.split(" ");
  const highlightEnd = words.at(-1);
  const highlightStart = words.slice(0, -1).join(" ");
  const tags = [ui.tags.ok, ui.tags.home, ui.tags.workshop, ui.tags.followUp];

  const ticker = [
    ...services.map((service) => copy.serviceName(service.id)),
    ...copy.zones.cities,
  ];

  return (
    <section className="relative overflow-hidden pt-18">
      <div className="blueprint-grid grid-fade absolute inset-0" />

      <div className="wrap relative pt-10 lg:pt-14">
        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: -40 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease }}
          className="absolute end-[clamp(1.25rem,4vw,2.5rem)] top-36 z-10 hidden xl:block"
        >
          <div className="relative grid size-48 place-items-center rounded-full bg-brand-navy shadow-2xl ring-8 ring-background">
            <ServiceDial dark className="absolute inset-4" />
            <span className="relative mt-24 rounded-full bg-brand-yellow px-3 py-1 text-sm font-extrabold text-brand-navy">
              {hero.badge.split(" ").slice(0, 2).join(" ")}
            </span>
          </div>
        </motion.div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <motion.div {...rise(0)}>
            <Eyebrow className="inline-flex rounded-full border border-border bg-white px-4 py-2 shadow-sm">
              {hero.eyebrow}
            </Eyebrow>
          </motion.div>
          <motion.p
            {...rise(0.1)}
            className="hidden items-center gap-2.5 text-sm font-bold text-brand-navy/70 md:flex"
          >
            <span className="relative flex size-2.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-brand-green opacity-60" />
              <span className="relative size-2.5 rounded-full bg-brand-green" />
            </span>
            {hero.support}
          </motion.p>
        </div>

        {/* Moves but never fades, so the main heading is readable from the first paint. */}
        <motion.h1
          className="display display-2xl mt-8 max-w-[17ch]"
          initial={{ y: 24 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.7, ease }}
        >
          {hero.title}{" "}
          <span className="text-brand-blue">
            {highlightStart}{" "}
            <span className="relative isolate inline-block">
              {highlightEnd}
              <svg
                viewBox="0 0 400 20"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-[0.1em] -z-1 h-[0.22em] w-full overflow-visible rtl:-scale-x-100"
              >
                <DrawPath
                  d="M4 13C70 5 150 4 214 8s120 5 182-2"
                  stroke="var(--brand-yellow)"
                  strokeWidth="10"
                  delay={0.6}
                  duration={0.8}
                />
              </svg>
            </span>
          </span>
        </motion.h1>

        <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1fr_auto] lg:gap-16">
          <motion.p {...rise(0.15)} className="max-w-2xl text-lg text-muted-foreground md:text-xl">
            {hero.body}
          </motion.p>
          <motion.div {...rise(0.25)} className="flex flex-col gap-3 sm:flex-row">
            <CtaLink to={pagePaths.contact} hash="intervention" arrow>
              {hero.primary}
            </CtaLink>
            <CtaLink to={pagePaths.services} variant="secondary">
              {hero.secondary}
            </CtaLink>
          </motion.div>
        </div>
      </div>

      {/* Service strip: the hovered or focused panel widens on desktop; a snap carousel on phones. */}
      <div className="wrap relative mt-12 lg:mt-16">

        <ul className="-mx-[clamp(1.25rem,4vw,2.5rem)] flex snap-x snap-mandatory gap-3 overflow-x-auto px-[clamp(1.25rem,4vw,2.5rem)] pb-2 [scrollbar-width:none] lg:mx-0 lg:h-[34rem] lg:overflow-visible lg:px-0 lg:pb-0">
          {services.map((service, index) => {
            const item = copy.serviceSection.items.find(({ id }) => id === service.id);
            const open = active === index;
            return (
              <motion.li
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 + index * 0.1, ease }}
                onMouseEnter={() => setActive(index)}
                className={cn(
                  `tone-${service.tone} relative h-[26rem] w-[80%] shrink-0 snap-start sm:w-[46%] lg:h-full lg:w-auto lg:min-w-0 lg:shrink lg:basis-0 lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(.2,.7,.2,1)]`,
                  open ? "lg:grow-[2.6]" : "lg:grow",
                )}
              >
                <SiteLink
                  to={service.href}
                  onFocus={() => setActive(index)}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] bg-brand-navy p-5 text-white md:p-6"
                >
                  <Photo
                    id={`hero-${service.id}`}
                    priority={index === 0}
                    className="absolute inset-0 h-full w-full scale-105 transition-transform duration-[1.2s] ease-out group-hover:scale-100"
                  />
                  <span className="photo-shade absolute inset-0" />
                  <span className="absolute inset-x-0 top-0 h-1.5 bg-(--tint)" />

                  <span className="relative flex items-start justify-between gap-3">
                    <span className="mono-tag rounded-full bg-white/15 px-2.5 py-1 text-white">
                      {pad(index + 1)}
                      <span className={cn(!open && "lg:hidden")}> · {tags[index]}</span>
                    </span>
                    <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-white p-2 shadow-lg">
                      <DeviceArt id={service.id} className="w-full" />
                    </span>
                  </span>

                  <span className="relative block">
                    <span className="block text-sm font-bold text-white/75">{item?.tag}</span>
                    <span className="display display-md mt-1 block text-white">
                      {copy.serviceName(service.id)}
                    </span>
                    <span
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-500",
                        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[1fr] opacity-100 lg:grid-rows-[0fr] lg:opacity-0",
                      )}
                    >
                      <span className="overflow-hidden">
                        <span className="mt-3 block max-w-md text-white/80">{item?.body}</span>
                      </span>
                    </span>
                    <span className="mt-5 inline-flex items-center gap-2 font-bold text-white">
                      <span className="grid size-10 place-items-center rounded-full bg-white text-brand-navy transition-transform group-hover:scale-110">
                        <DirectionalArrow />
                      </span>
                      <span className={cn(!open && "lg:sr-only")}>{copy.common.learnMore}</span>
                    </span>
                  </span>
                </SiteLink>
              </motion.li>
            );
          })}
        </ul>
      </div>

      <div className="relative mt-14 border-y border-border bg-white py-5">
        <Marquee
          label={hero.support}
          items={ticker.map((label) => (
            <span className="text-lg font-extrabold whitespace-nowrap text-brand-navy md:text-xl">
              {label}
            </span>
          ))}
          separator={<MiniDial className="mx-7 size-6" />}
        />
      </div>
    </section>
  );
}
