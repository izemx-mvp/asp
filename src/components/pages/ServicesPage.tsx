import { motion } from "framer-motion";

import { DeviceArt } from "@/components/graphics/DeviceArt";
import { Reveal } from "@/components/motion/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";
import { Modes } from "@/components/sections/Modes";
import { CtaLink, DirectionalArrow } from "@/components/site/Cta";
import { Eyebrow, Tag } from "@/components/site/Heading";
import { Photo } from "@/components/site/Photo";
import { SiteLink } from "@/components/site/SiteLink";
import { services } from "@/data/services";
import { getCopy } from "@/i18n";
import type { Locale } from "@/i18n/types";
import { pad } from "@/lib/spotlight";
import { cn } from "@/lib/utils";

const ease = [0.2, 0.7, 0.2, 1] as const;

export function ServicesPage({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const { servicesPage, common, ui } = copy;
  return (
    <>
      <section className="relative overflow-hidden pt-18">
        <div className="blueprint-grid grid-fade absolute inset-0" />
        <div className="wrap relative pt-12 pb-14 lg:pt-20">
          <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <Eyebrow>{servicesPage.eyebrow}</Eyebrow>
              <motion.h1
                initial={{ y: 24 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease }}
                className="display display-2xl mt-6"
              >
                {servicesPage.title}
              </motion.h1>
            </div>
            <p className="text-lg text-muted-foreground md:text-xl">{servicesPage.body}</p>
          </div>

          {/* Visual table of contents: each tile jumps to its section below. */}
          <ul className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {services.map((service, index) => (
              <motion.li
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 + index * 0.08, ease }}
                className={`tone-${service.tone}`}
              >
                <a
                  href={`#${service.id}`}
                  className="group relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-[1.5rem] bg-brand-navy p-4 text-white md:aspect-[4/5] md:p-5"
                >
                  <Photo
                    id={`hero-${service.id}`}
                    priority={index < 2}
                    className="absolute inset-0 h-full w-full transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <span className="photo-shade absolute inset-0" />
                  <span className="absolute inset-x-0 top-0 h-1.5 bg-(--tint)" />
                  <span className="mono-tag relative self-start rounded-full bg-white/15 px-2.5 py-1">
                    {pad(index + 1)}
                  </span>
                  <span className="relative flex items-end justify-between gap-3">
                    <span className="text-lg leading-tight font-extrabold md:text-2xl">
                      {copy.serviceName(service.id)}
                    </span>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-brand-navy transition-transform group-hover:translate-y-1">
                      <DirectionalArrow className="rotate-90 rtl:scale-x-100" />
                    </span>
                  </span>
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <div className="space-y-24 py-12 lg:space-y-36 lg:py-20">
        {services.map((service, index) => {
          const detail = servicesPage.details[service.id];
          const item = copy.serviceSection.items.find(({ id }) => id === service.id);
          const flip = index % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.id}
              className={`tone-${service.tone} wrap scroll-mt-28`}
            >
              <Reveal className={cn("flex items-end gap-5", flip && "lg:justify-end")}>
                <span aria-hidden="true" className="numeral text-8xl md:text-[10rem]">
                  {pad(index + 1)}
                </span>
                <div className="pb-2 md:pb-4">
                  <p className="font-bold text-(--tint-ink)">{item?.tag}</p>
                  <h2 className="display display-xl">{detail.eyebrow}</h2>
                </div>
              </Reveal>

              <div className="relative mt-8 grid items-center lg:grid-cols-12">
                <Reveal
                  className={cn(
                    "lg:col-span-8",
                    flip ? "lg:col-start-5 lg:row-start-1" : "lg:col-start-1 lg:row-start-1",
                  )}
                >
                  <SiteLink
                    to={service.href}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="group relative block overflow-hidden rounded-[2rem]"
                  >
                    <Photo
                      id={`row-${service.id}`}
                      className="aspect-4/3 transition-transform duration-[1.2s] ease-out group-hover:scale-105 lg:aspect-[16/11]"
                    />
                    <Tag className={cn("absolute top-5", flip ? "end-5" : "start-5")}>{ui.tags.ok}</Tag>
                  </SiteLink>
                </Reveal>

                <Reveal
                  delay={0.12}
                  className={cn(
                    "relative z-1 -mt-16 mx-3 lg:row-start-1 lg:mx-0 lg:mt-0 lg:col-span-5",
                    flip ? "lg:col-start-1" : "lg:col-start-8",
                  )}
                >
                  <div className="surface p-7 md:p-10">
                    <div className="flex items-center gap-4">
                      <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-(--tint-soft) p-2">
                        <DeviceArt id={service.id} live className="w-full" />
                      </span>
                      <p className="font-bold text-(--tint-ink)">{item?.subtitle}</p>
                    </div>
                    <p className="mt-6 text-lg text-muted-foreground">{detail.intro}</p>
                    <ol className="mt-6 border-t border-border">
                      {detail.offers.map((offer, i) => (
                        <li
                          key={offer}
                          className="flex items-center gap-4 border-b border-border py-3 font-bold"
                        >
                          <span className="mono-tag text-(--tint-ink)">{pad(i + 1)}</span>
                          {offer}
                        </li>
                      ))}
                    </ol>
                    <CtaLink
                      to={service.href}
                      arrow
                      className="mt-8"
                      aria-label={`${common.learnMore} : ${detail.eyebrow}`}
                    >
                      {common.learnMore}
                    </CtaLink>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <Modes />
      <FinalCta />
    </>
  );
}
