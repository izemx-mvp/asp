import {
  AirVent,
  Building2,
  ChefHat,
  CircleAlert,
  Coffee,
  CookingPot,
  Cpu,
  CupSoda,
  Droplets,
  Fan,
  Grid2x2,
  House,
  Layers,
  MonitorPlay,
  Network,
  Phone,
  Power,
  Refrigerator,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Tv,
  Warehouse,
  WashingMachine,
  Wind,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { motion } from "framer-motion";

import { DeviceArt } from "@/components/graphics/DeviceArt";
import { ServiceDial } from "@/components/graphics/ServiceDial";
import { Marquee } from "@/components/motion/Marquee";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Faq } from "@/components/sections/Faq";
import { InterventionForm } from "@/components/sections/InterventionForm";
import { Process } from "@/components/sections/Process";
import { CtaAnchor, CtaLink, DirectionalArrow } from "@/components/site/Cta";
import { Kicker, SectionHeading, Tag } from "@/components/site/Heading";
import { WhatsAppIcon } from "@/components/site/icons";
import { Photo } from "@/components/site/Photo";
import { SiteLink } from "@/components/site/SiteLink";
import { site, waLink } from "@/config/site";
import { services } from "@/data/services";
import { toneClass } from "@/data/tones";
import { getCopy, pagePaths } from "@/i18n";
import type { Locale, ServiceId } from "@/i18n/types";
import { pad, trackSpotlight } from "@/lib/spotlight";

const ease = [0.2, 0.7, 0.2, 1] as const;

// Icons follow the order of the offers and equipment lists in the copy files.
const icons: Record<ServiceId, { offers: LucideIcon[]; equipment: LucideIcon[] }> = {
  climatisation: {
    offers: [AirVent, ShieldCheck, Wrench, Droplets],
    equipment: [AirVent, Fan, Grid2x2, Network],
  },
  electromenager: {
    offers: [Search, Wrench, House, Warehouse],
    equipment: [Refrigerator, WashingMachine, CookingPot, Wind, ChefHat],
  },
  "machines-a-cafe": {
    offers: [Search, ShieldCheck, Droplets, Wrench],
    equipment: [Coffee, Building2, CupSoda, Layers],
  },
  "electronique-tv": {
    offers: [Search, Cpu, Wrench, Power],
    equipment: [Tv, MonitorPlay, Sun, Sparkles],
  },
};

export function ServicePage({ locale, id }: { locale: Locale; id: ServiceId }) {
  const copy = getCopy(locale);
  const { ui, contactPage, nav } = copy;
  const detail = copy.servicesPage.details[id];
  const item = copy.serviceSection.items.find((entry) => entry.id === id);

  return (
    <div className={toneClass(id)}>
      {/* Hero: copy on a tinted wash, photo bleeding to the screen edge on desktop. */}
      <section className="relative overflow-hidden bg-(--tint-soft) pt-18">
        <div className="blueprint-grid grid-fade absolute inset-0" />
        <div className="wrap relative grid gap-12 pt-10 pb-14 lg:min-h-[44rem] lg:grid-cols-2 lg:items-center lg:pt-12 lg:pb-20">
          <div className="lg:pe-10">
            <nav aria-label={nav.services} className="text-sm font-bold text-brand-navy/60">
              <SiteLink to={pagePaths.services} className="hover:text-brand-blue">
                {nav.services}
              </SiteLink>
              <span className="mx-2">/</span>
              <span className="text-(--tint-ink)">{detail.eyebrow}</span>
            </nav>
            <motion.h1
              initial={{ y: 24 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="display display-xl mt-6"
            >
              {detail.title}
            </motion.h1>
            <p className="mt-6 max-w-xl text-lg text-brand-navy/80 md:text-xl">{detail.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <CtaLink to={pagePaths.contact} search={{ service: id }} hash="intervention" arrow>
                {nav.request}
              </CtaLink>
              <CtaAnchor
                href={`tel:${site.telLinks[0]}`}
                aria-label={`${copy.common.call} ${site.phones[0]}`}
              >
                <Phone aria-hidden="true" className="size-4.5" />
                <span dir="ltr">{site.phones[0]}</span>
              </CtaAnchor>
            </div>
            <ul className="mt-10 flex flex-wrap gap-2">
              {detail.equipment.map((name) => (
                <li
                  key={name}
                  className="rounded-full border border-(--tint)/30 bg-white/70 px-3.5 py-1.5 text-sm font-bold"
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease }}
            className="relative lg:absolute lg:inset-y-6 lg:end-0 lg:w-[46vw] lg:max-w-[52rem]"
          >
            <Photo
              id={`hero-${id}`}
              priority
              className="aspect-4/5 rounded-[2rem] sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:rounded-e-none lg:rounded-s-[2.5rem]"
            />
            <div className="absolute start-5 bottom-5 flex items-end gap-3 md:start-8 md:bottom-8">
              <span className="grid size-24 place-items-center rounded-3xl bg-white p-3 shadow-2xl md:size-28">
                <DeviceArt id={id} live className="w-full" />
              </span>
              <span className="mb-2 flex flex-col gap-2">
                <Tag>{ui.tags.ok}</Tag>
                <Tag>{ui.tags.followUp}</Tag>
              </span>
            </div>
            <span className="absolute end-5 top-5 hidden rounded-full bg-brand-navy px-4 py-2 text-sm font-bold text-white md:inline-block lg:end-10">
              {item?.tag}
            </span>
          </motion.div>
        </div>
      </section>

      {/* Equipment ticker */}
      <div className="border-b border-border bg-brand-navy py-6 text-white">
        <Marquee
          label={detail.equipmentTitle}
          speed={30}
          items={detail.equipment.map((name) => (
            <span className="display display-md whitespace-nowrap">{name}</span>
          ))}
          separator={<span aria-hidden="true" className="mx-8 size-3 rounded-full bg-(--tint)" />}
        />
      </div>

      {/* Offers */}
      <section className="section-y">
        <div className="wrap">
          <div className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr]">
            <SectionHeading index="01" eyebrow={detail.eyebrow} title={ui.offersTitle} size="xl" />
            <Reveal delay={0.1}>
              <p className="text-lg text-muted-foreground">{item?.body}</p>
            </Reveal>
          </div>
          <Stagger as="ul" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {detail.offers.map((offer, index) => {
              const Icon = icons[id].offers[index] ?? Wrench;
              return (
                <StaggerItem as="li" key={offer}>
                  <div
                    onPointerMove={trackSpotlight}
                    className="spotlight group flex h-full min-h-60 flex-col justify-between overflow-hidden rounded-[1.6rem] border border-border bg-white p-6 transition-colors duration-300 hover:border-(--tint) md:p-7"
                  >
                    <div className="flex items-start justify-between">
                      <span className="grid size-14 place-items-center rounded-2xl bg-(--tint-soft) text-(--tint-ink) transition-colors duration-300 group-hover:bg-(--tint) group-hover:text-white">
                        <Icon aria-hidden="true" className="size-7" strokeWidth={1.75} />
                      </span>
                      <span aria-hidden="true" className="numeral text-6xl">
                        {pad(index + 1)}
                      </span>
                    </div>
                    <h3 className="mt-10 text-2xl leading-snug font-extrabold">{offer}</h3>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Equipment + symptoms */}
      <section className="section-y border-y border-border bg-white">
        <div className="wrap">
          <SectionHeading index="02" eyebrow={detail.equipmentTitle} title={detail.issuesTitle} size="xl" className="max-w-3xl" />
          <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.15fr]">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <aside className="on-dark relative flex min-h-[30rem] flex-col justify-end overflow-hidden rounded-[2rem] bg-brand-navy p-7 text-white md:p-9">
                <Photo id={`row-${id}`} className="absolute inset-0 h-full w-full" />
                <div className="photo-shade absolute inset-0" />
                <div className="relative">
                  <p className="display display-md">{ui.symptomAside.title}</p>
                  <p className="mt-3 max-w-md text-white/80">{ui.symptomAside.body}</p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <CtaLink to={pagePaths.contact} search={{ service: id }} hash="intervention" arrow>
                      {nav.request}
                    </CtaLink>
                    <CtaAnchor
                      variant="whatsapp"
                      href={waLink(ui.form.waIntervention)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppIcon className="size-5" />
                      {copy.common.whatsapp}
                    </CtaAnchor>
                  </div>
                </div>
              </aside>
            </Reveal>
            <Stagger as="ul" className="grid gap-3">
              {detail.issues.map((issue, index) => (
                <StaggerItem
                  as="li"
                  key={issue}
                  className="group flex items-center gap-5 rounded-[1.4rem] border border-border bg-background p-5 transition-colors duration-300 hover:border-(--tint) hover:bg-(--tint-soft) md:p-6"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-(--tint-ink) shadow-sm">
                    <CircleAlert aria-hidden="true" className="size-6" />
                  </span>
                  <span className="flex-1 text-lg font-bold">{issue}</span>
                  <span className="mono-tag text-muted-foreground">{pad(index + 1)}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <Process index="03" eyebrow={detail.eyebrow} title={detail.processTitle} steps={detail.process.map((title) => ({ title }))} />
      <Faq items={detail.faq} className="border-t border-border bg-white" />

      {/* Request form */}
      <section id="intervention" className="section-y scroll-mt-10 bg-(--tint-soft)">
        <div className="wrap grid gap-5 lg:grid-cols-[1fr_1.7fr]">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="on-dark relative overflow-hidden rounded-[2rem] bg-brand-navy p-7 text-white md:p-9">
              <ServiceDial dark className="absolute -end-24 -top-24 w-56 opacity-15" />
              <Kicker dark>{contactPage.eyebrow}</Kicker>
              <h2 className="display display-lg relative mt-5">{contactPage.formTitle}</h2>
              <p className="relative mt-4 text-white/80">{contactPage.body}</p>
              <ul className="relative mt-8 space-y-2">
                {site.phones.map((phone, index) => (
                  <li key={phone}>
                    <a
                      href={`tel:${site.telLinks[index]}`}
                      className="flex items-center gap-3 rounded-2xl border border-white/15 px-4 py-3 font-bold transition-colors hover:bg-white/10"
                    >
                      <Phone aria-hidden="true" className="size-4.5 text-brand-yellow" />
                      <span dir="ltr">{phone}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal className="surface p-5 sm:p-8 md:p-10">
            <InterventionForm service={id} />
          </Reveal>
        </div>
      </section>

      {/* Other services */}
      <section className="section-y">
        <div className="wrap">
          <SectionHeading title={ui.otherServices} size="xl" />
          <Stagger as="ul" className="mt-10 grid gap-4 md:grid-cols-3">
            {services
              .filter((service) => service.id !== id)
              .map((service) => (
                <StaggerItem as="li" key={service.id} className={`tone-${service.tone}`}>
                  <SiteLink
                    to={service.href}
                    className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-brand-navy p-6 text-white"
                  >
                    <Photo
                      id={`hero-${service.id}`}
                      className="absolute inset-0 h-full w-full transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                    />
                    <span className="photo-shade absolute inset-0" />
                    <span className="absolute inset-x-0 top-0 h-1.5 bg-(--tint)" />
                    <span className="relative flex items-end justify-between gap-4">
                      <span className="display display-md">{copy.serviceName(service.id)}</span>
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-brand-navy transition-transform group-hover:scale-110">
                        <DirectionalArrow />
                      </span>
                    </span>
                  </SiteLink>
                </StaggerItem>
              ))}
          </Stagger>
        </div>
      </section>
    </div>
  );
}
