import { Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { InterventionForm } from "@/components/sections/InterventionForm";
import { Eyebrow, Kicker } from "@/components/site/Heading";
import { WhatsAppIcon } from "@/components/site/icons";
import { SocialLinks } from "@/components/site/SocialLinks";
import { mapEmbed, mapLink, site, waLink } from "@/config/site";
import { getCopy } from "@/i18n";
import type { Locale, ServiceId } from "@/i18n/types";

const quickTile =
  "group block h-full rounded-[1.75rem] border border-border bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-blue hover:shadow-[0_24px_60px_-30px_color-mix(in_oklab,var(--brand-blue)_60%,transparent)] md:p-7";

function ContactRow({
  href,
  icon,
  children,
}: {
  href: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  const external = href.startsWith("http");
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="flex min-h-14 items-center gap-4 rounded-2xl border border-white/15 px-4 py-2.5 text-lg font-bold transition-colors hover:bg-white/10"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-brand-yellow">
          {icon}
        </span>
        {children}
      </a>
    </li>
  );
}

export function ContactPage({
  locale,
  service,
}: {
  locale: Locale;
  service?: ServiceId | undefined;
}) {
  const copy = getCopy(locale);
  const page = copy.contactPage;
  return (
    <>
      <section className="relative overflow-hidden pt-18">
        <div className="blueprint-grid grid-fade absolute inset-0" />
        <div className="wrap relative pt-12 pb-12 lg:pt-20">
          <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <Eyebrow>{page.eyebrow}</Eyebrow>
              <h1 className="display display-2xl mt-6">{page.title}</h1>
            </div>
            <p className="text-lg text-muted-foreground md:text-xl">{page.body}</p>
          </div>

          {/* Quick channels */}
          <Stagger as="ul" className="mt-12 grid gap-3 md:grid-cols-3">
            <StaggerItem as="li">
              <a href={`tel:${site.telLinks[0]}`} className={quickTile}>
                <span className="grid size-14 place-items-center rounded-2xl bg-brand-blue text-white">
                  <Phone aria-hidden="true" className="size-6" />
                </span>
                <span className="mt-8 block text-sm font-bold text-muted-foreground">{copy.ui.ctaHints.call}</span>
                <span dir="ltr" className="mt-1 block text-2xl font-extrabold">{site.phones[0]}</span>
                <span dir="ltr" className="mt-1 block font-bold text-brand-navy/60">{site.phones[1]}</span>
              </a>
            </StaggerItem>
            <StaggerItem as="li">
              <a href={waLink(copy.ui.form.waIntervention)} target="_blank" rel="noopener noreferrer" className={quickTile}>
                <span className="grid size-14 place-items-center rounded-2xl bg-brand-green text-brand-navy">
                  <WhatsAppIcon className="size-6" />
                </span>
                <span className="mt-8 block text-sm font-bold text-muted-foreground">{copy.ui.ctaHints.whatsapp}</span>
                <span className="mt-1 block text-2xl font-extrabold">{copy.common.whatsapp}</span>
              </a>
            </StaggerItem>
            <StaggerItem as="li">
              <a href={mapLink} target="_blank" rel="noopener noreferrer" className={quickTile}>
                <span className="grid size-14 place-items-center rounded-2xl bg-brand-orange text-brand-navy">
                  <MapPin aria-hidden="true" className="size-6" />
                </span>
                <span className="mt-8 block text-sm font-bold text-muted-foreground">{copy.ui.seeMap}</span>
                <span className="mt-1 block text-lg leading-snug font-extrabold">{page.address}</span>
              </a>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <section className="wrap relative grid gap-5 pb-20 lg:grid-cols-[1.65fr_1fr] lg:pb-28">
        <div id="intervention" className="surface scroll-mt-24 self-start p-5 sm:p-8 md:p-10">
          <Kicker index="01">{copy.nav.request}</Kicker>
          <h2 className="display display-lg mt-5">{page.formTitle}</h2>
          <p className="mt-3 mb-8 text-muted-foreground">{page.formBody}</p>
          <InterventionForm service={service} />
        </div>

        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <div className="on-dark overflow-hidden rounded-[2rem] bg-brand-navy text-white">
            <iframe
              src={mapEmbed(locale)}
              title={`${copy.ui.seeMap} : ${page.address}`}
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="block h-80 w-full border-0 bg-secondary"
            />
            <div className="p-7">
              <h2 className="text-xl font-extrabold">{page.contactTitle}</h2>
              <p className="mt-2 text-white/70">{page.hoursNote}</p>
              <ul className="mt-6 space-y-2">
                {site.phones.map((phone, index) => (
                  <ContactRow
                    key={phone}
                    href={`tel:${site.telLinks[index]}`}
                    icon={<Phone aria-hidden="true" className="size-5" />}
                  >
                    <span dir="ltr">{phone}</span>
                  </ContactRow>
                ))}
                {site.email && (
                  <ContactRow
                    href={`mailto:${site.email}`}
                    icon={<Mail aria-hidden="true" className="size-5" />}
                  >
                    <span className="break-all">{site.email}</span>
                  </ContactRow>
                )}
              </ul>
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/15 pt-6">
                <p className="font-bold">{copy.ui.social}</p>
                <SocialLinks className="grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-brand-navy" />
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
