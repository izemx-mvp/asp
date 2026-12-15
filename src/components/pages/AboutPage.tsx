import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MapPin } from "lucide-react";
import { useRef } from "react";

import { ServiceDial } from "@/components/graphics/ServiceDial";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";
import { Zones } from "@/components/sections/Zones";
import { CtaAnchor } from "@/components/site/Cta";
import { Eyebrow, Kicker, SectionHeading, Tag } from "@/components/site/Heading";
import { Photo } from "@/components/site/Photo";
import { mapLink, site } from "@/config/site";
import { getCopy } from "@/i18n";
import type { Locale } from "@/i18n/types";
import { pad } from "@/lib/spotlight";

const ease = [0.2, 0.7, 0.2, 1] as const;

export function AboutPage({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const page = copy.aboutPage;
  const [lead, ...story] = page.story;
  const photoRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1.15, 1]);

  return (
    <>
      <section className="relative overflow-hidden pt-18">
        <div className="blueprint-grid grid-fade absolute inset-0" />
        <div className="wrap relative pt-12 pb-12 lg:pt-20">
          <div className="grid items-end gap-8 lg:grid-cols-[1.6fr_1fr]">
            <div>
              <Eyebrow>{page.eyebrow}</Eyebrow>
              <motion.h1
                initial={{ y: 24 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease }}
                className="display display-2xl mt-6"
              >
                {page.title}
              </motion.h1>
            </div>
            <p className="text-lg text-muted-foreground md:text-xl">{page.body}</p>
          </div>
        </div>
        <div className="px-3 md:px-5">
          <div ref={photoRef} className="relative overflow-hidden rounded-[2rem]">
            <motion.div style={{ scale }}>
              <Photo id="about-hero" priority className="aspect-4/3 md:aspect-[21/9]" />
            </motion.div>
            <div className="absolute start-5 bottom-5 flex items-center gap-3 rounded-full bg-white py-2 ps-2 pe-5 shadow-xl md:start-8 md:bottom-8">
              <span className="grid size-10 place-items-center rounded-full bg-brand-orange text-brand-navy">
                <MapPin aria-hidden="true" className="size-5" />
              </span>
              <span className="font-bold">
                {site.zones[0]} · {copy.ui.workshopPin}
              </span>
            </div>
            <div className="absolute end-5 top-5 hidden size-32 place-items-center rounded-full bg-brand-navy/90 p-2 md:grid md:end-8 md:top-8">
              <ServiceDial dark className="w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-y">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Kicker index="01">{copy.ui.storyLabel}</Kicker>
            <Reveal>
              <h2 className="display display-xl mt-6 text-brand-blue">{page.storyTitle}</h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="display display-md text-brand-navy">{lead}</p>
            <div className="rainbow-rule my-9 h-1 w-24 rounded-full" />
            <div className="space-y-5 text-lg text-muted-foreground">
              {story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Commitments */}
      <section className="on-dark section-y bg-brand-navy text-white">
        <div className="wrap">
          <SectionHeading index="02" eyebrow={page.eyebrow} title={page.commitmentsTitle} dark size="xl" />
          <Stagger as="ol" className="mt-12 border-t border-white/15">
            {page.commitments.map((commitment, index) => (
              <StaggerItem
                as="li"
                key={commitment.title}
                className="group grid gap-3 border-b border-white/15 py-8 transition-colors md:grid-cols-[6rem_1fr_1.2fr] md:items-center md:gap-10 md:py-10"
              >
                <span aria-hidden="true" className="text-stroke-white text-5xl leading-none font-extrabold transition-colors group-hover:text-brand-yellow md:text-6xl">
                  {pad(index + 1)}
                </span>
                <h3 className="display display-md transition-colors group-hover:text-brand-yellow">
                  {commitment.title}
                </h3>
                <p className="text-lg text-white/75">{commitment.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Workshop */}
      <section className="section-y">
        <div className="wrap grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-[2rem] bg-secondary p-7 md:p-10">
              <div>
                <Kicker index="03">{copy.ui.workshopPin}</Kicker>
                <h2 className="display display-lg mt-6">{page.workshopTitle}</h2>
                <p className="mt-5 text-lg text-brand-navy/80">{page.workshopBody}</p>
              </div>
              <div className="mt-10">
                <p className="flex gap-3 font-bold">
                  <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-blue" />
                  {copy.contactPage.address}
                </p>
                <CtaAnchor href={mapLink} target="_blank" rel="noopener noreferrer" className="mt-6">
                  {copy.ui.seeMap}
                </CtaAnchor>
              </div>
            </div>
          </Reveal>
          <Stagger as="ul" className="grid grid-cols-2 gap-4 lg:col-span-7">
            <StaggerItem as="li" className="row-span-2">
              <Photo id="atelier-2" className="h-full min-h-80 w-full rounded-[1.75rem]" />
            </StaggerItem>
            <StaggerItem as="li" className="relative">
              <Photo id="atelier-1" className="aspect-square h-full rounded-[1.75rem]" />
              <Tag className="absolute start-3 top-3">{copy.ui.tags.workshop}</Tag>
            </StaggerItem>
            <StaggerItem as="li">
              <Photo id="atelier-3" className="aspect-square h-full rounded-[1.75rem]" />
            </StaggerItem>
            <StaggerItem as="li" className="col-span-2">
              <Photo id="atelier-4" className="aspect-[2/1] rounded-[1.75rem]" />
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <Zones index="04" className="pt-0" />
      <FinalCta />
    </>
  );
}
