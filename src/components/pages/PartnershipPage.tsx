import { motion } from "framer-motion";
import {
  Camera,
  Check,
  ClipboardList,
  FileText,
  MapPinned,
  PackageCheck,
  Search,
  ShieldCheck,
  ShieldOff,
  Signature,
  Gauge,
  Wrench,
} from "lucide-react";

import { ServiceDial } from "@/components/graphics/ServiceDial";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { PartnershipForm } from "@/components/sections/PartnershipForm";
import { Process } from "@/components/sections/Process";
import { ctaClass } from "@/components/site/Cta";
import { Kicker, SectionHeading, Tag } from "@/components/site/Heading";
import { Photo } from "@/components/site/Photo";
import { getCopy } from "@/i18n";
import type { Locale, SiteCopy } from "@/i18n/types";
import { pad, trackSpotlight } from "@/lib/spotlight";
import { cn } from "@/lib/utils";

const ease = [0.2, 0.7, 0.2, 1] as const;

// In the order of partnershipPage.services.
const serviceIcons = [ShieldCheck, ShieldOff, Wrench, Search, ClipboardList, Camera, PackageCheck];
// In the order of partnershipPage.pillars.
const pillarIcons = [MapPinned, Gauge, Signature];
const pillarTones = ["tone-blue", "tone-orange", "tone-green"];

/** Illustration of an intervention report, labelled as an example. */
function ReportMock({ copy }: { copy: SiteCopy }) {
  const { partnershipPage, ui } = copy;
  const done = 2;
  return (
    <div className="surface overflow-hidden">
      <div className="flex items-center justify-between gap-4 bg-brand-navy px-6 py-5 text-white">
        <p className="flex items-center gap-3 font-bold">
          <FileText aria-hidden="true" className="size-5 text-brand-yellow" />
          {partnershipPage.reportFields[0]?.value}
        </p>
        <Tag>{ui.example}</Tag>
      </div>
      <dl className="grid gap-px bg-border sm:grid-cols-2">
        {partnershipPage.reportFields.map((field) => (
          <div key={field.label} className="bg-white px-6 py-4">
            <dt className="text-sm text-muted-foreground">{field.label}</dt>
            <dd className="mt-0.5 font-bold">{field.value}</dd>
          </div>
        ))}
      </dl>
      <ol className="grid grid-cols-4 border-t border-border px-3 pt-6 pb-5">
        {ui.report.timeline.map((step, index) => (
          <li key={step} className="relative text-center text-xs font-semibold sm:text-sm">
            {index > 0 && (
              <span
                className={cn(
                  "absolute end-1/2 top-3.5 h-0.5 w-full",
                  index <= done ? "bg-brand-blue" : "bg-border",
                )}
              />
            )}
            <span
              className={cn(
                "relative z-1 mx-auto mb-2 grid size-7 place-items-center rounded-full border-2",
                index <= done
                  ? "border-brand-blue bg-brand-blue text-white"
                  : "border-border bg-white",
              )}
            >
              {index <= done && <Check aria-hidden="true" className="size-4" strokeWidth={3} />}
            </span>
            {step}
          </li>
        ))}
      </ol>
      <div className="border-t border-border px-6 py-5">
        <p className="text-sm text-muted-foreground">{ui.report.photos}</p>
        <div className="mt-3 grid grid-cols-4 gap-2.5">
          {([1, 2, 3, 4] as const).map((number) => (
            <Photo key={number} id={`report-${number}`} className="aspect-square rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function PartnershipPage({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const page = copy.partnershipPage;
  const lines = page.title.split(/(?<=\.)\s+/);
  return (
    <>
      {/* Hero */}
      <section className="px-3 pt-20 md:px-5">
        <div className="on-dark relative overflow-hidden rounded-[2rem] bg-brand-navy text-white">
          <div className="blueprint-grid-dark absolute inset-0" />
          <div className="relative grid lg:min-h-[46rem] lg:grid-cols-[1.15fr_1fr]">
            <div className="flex flex-col justify-center px-[clamp(1.25rem,4vw,3.5rem)] py-16 lg:py-24">
              <Kicker dark>{page.eyebrow}</Kicker>
              <h1 className="display display-xl mt-7 lg:text-[clamp(3rem,5vw,4.75rem)]">
                {lines.map((line, index) => (
                  <motion.span
                    key={line}
                    initial={{ y: 24 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, delay: index * 0.1, ease }}
                    className={cn("block", index === lines.length - 1 && "text-brand-yellow")}
                  >
                    {line}
                  </motion.span>
                ))}
              </h1>
              <p className="mt-7 max-w-xl text-lg text-white/75 md:text-xl">{page.body}</p>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <a href="#partenariat" className={ctaClass("primary")}>
                  {page.button}
                </a>
                <p className="text-sm text-white/70">{copy.sav.note}</p>
              </div>
            </div>
            <div className="relative min-h-[28rem] p-3 lg:p-4">
              <Photo
                id="hero-partenariat"
                priority
                className="absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] rounded-[1.6rem] lg:inset-4 lg:h-[calc(100%-2rem)] lg:w-[calc(100%-2rem)]"
              />
              <div className="absolute start-8 bottom-8 grid size-28 place-items-center rounded-full bg-brand-navy/90 p-2 md:size-32">
                <ServiceDial dark className="w-full" />
              </div>
              <Tag className="absolute end-8 top-8">{copy.ui.tags.followUp}</Tag>
            </div>
          </div>
        </div>
      </section>

      {/* What we handle */}
      <section className="section-y">
        <div className="wrap">
          <SectionHeading index="01" eyebrow={page.eyebrow} title={page.servicesTitle} size="xl" className="max-w-3xl" />
          <Stagger as="ul" className="mt-12 grid gap-x-10 md:grid-cols-2">
            {page.services.map((service, index) => {
              const Icon = serviceIcons[index] ?? ClipboardList;
              return (
                <StaggerItem
                  as="li"
                  key={service}
                  className="group flex items-center gap-5 border-t border-brand-navy/15 py-6 last:border-b md:[&:nth-last-child(2)]:border-b"
                >
                  <span className="mono-tag w-7 text-brand-blue">{pad(index + 1)}</span>
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-secondary text-brand-blue transition-colors duration-300 group-hover:bg-brand-blue group-hover:text-white">
                    <Icon aria-hidden="true" className="size-7" strokeWidth={1.75} />
                  </span>
                  <h3 className="text-xl leading-snug font-extrabold md:text-2xl">{service}</h3>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Pillars */}
      <section className="on-dark section-y bg-brand-navy text-white">
        <div className="wrap">
          <SectionHeading index="02" eyebrow={copy.sav.eyebrow} title={page.pillarsTitle} dark size="xl" className="max-w-3xl" />
          <Stagger as="ul" className="mt-12 grid gap-4 lg:grid-cols-3">
            {page.pillars.map((pillar, index) => {
              const Icon = pillarIcons[index] ?? MapPinned;
              return (
                <StaggerItem as="li" key={pillar.title} className={pillarTones[index] ?? ""}>
                  <article
                    onPointerMove={trackSpotlight}
                    className="spotlight flex h-full min-h-80 flex-col justify-between rounded-[1.75rem] border border-white/12 bg-white/[0.04] p-7 md:p-9"
                  >
                    <div className="flex items-start justify-between">
                      <span className="grid size-14 place-items-center rounded-2xl bg-(--tint) text-white">
                        <Icon aria-hidden="true" className="size-7" strokeWidth={2} />
                      </span>
                      <span aria-hidden="true" className="text-stroke-white text-7xl leading-none font-extrabold">
                        {pad(index + 1)}
                      </span>
                    </div>
                    <div className="mt-12">
                      <h3 className="display display-md">{pillar.title}</h3>
                      <p className="mt-3 text-lg text-white/75">{pillar.body}</p>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <Process index="03" eyebrow={page.eyebrow} title={page.processTitle} steps={page.process.map((title) => ({ title }))} />

      {/* Report preview */}
      <section className="section-y overflow-hidden bg-secondary">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <SectionHeading index="04" eyebrow={copy.ui.report.photos} title={page.reportTitle} size="xl" />
            <Stagger as="ul" className="mt-8 flex flex-wrap gap-2">
              {copy.ui.report.timeline.map((step, index) => (
                <StaggerItem
                  as="li"
                  key={step}
                  className="flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 font-bold"
                >
                  <span className="mono-tag text-brand-blue">{pad(index + 1)}</span>
                  {step}
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <Reveal className="relative">
            <div className="absolute -inset-6 -z-0 rotate-3 rounded-[2rem] bg-brand-blue/10" />
            <div className="relative lg:-rotate-1">
              <ReportMock copy={copy} />
            </div>
            <Tag className="absolute -top-3 start-10">{copy.ui.tags.ok}</Tag>
          </Reveal>
        </div>
      </section>

      {/* Form */}
      <section id="partenariat" className="section-y scroll-mt-10">
        <div className="wrap grid gap-5 lg:grid-cols-[1fr_1.6fr]">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="on-dark relative flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-[2rem] bg-brand-navy p-7 text-white md:p-9">
              <Photo id="audience-marques" className="absolute inset-0 h-full w-full" />
              <div className="photo-shade absolute inset-0" />
              <div className="relative">
                <Kicker dark>{copy.sav.note}</Kicker>
                <h2 className="display display-lg mt-5">{page.formTitle}</h2>
                <p className="mt-4 text-lg text-white/80">{page.formBody}</p>
              </div>
            </div>
          </Reveal>
          <Reveal className="surface p-5 sm:p-8 md:p-10">
            <PartnershipForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
