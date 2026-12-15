import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { ServiceDial } from "@/components/graphics/ServiceDial";
import { mapLink, site, waLink } from "@/config/site";
import { services } from "@/data/services";
import { pagePaths, useCopy } from "@/i18n";
import { pad } from "@/lib/spotlight";
import { cn } from "@/lib/utils";

import { DirectionalArrow } from "./Cta";
import { WhatsAppIcon } from "./icons";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { SiteLink } from "./SiteLink";
import { SocialLinks } from "./SocialLinks";

const heading = "kicker mb-5 text-brand-yellow";
const link =
  "group inline-flex items-center gap-3 py-1.5 font-semibold text-white/75 transition-colors hover:text-white";

function ContactTile({
  href,
  icon,
  label,
  value,
  external = false,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  value: ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex h-full items-center gap-4 rounded-[1.25rem] border border-white/12 bg-white/[0.04] p-4 transition-colors duration-300 hover:border-white/30 hover:bg-white/[0.08]"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-brand-navy transition-colors group-hover:bg-brand-yellow">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-semibold text-white/60">{label}</span>
        <span className="block font-extrabold">{value}</span>
      </span>
      <DirectionalArrow className="text-white/40 transition-all group-hover:translate-x-0.5 group-hover:text-white rtl:group-hover:-translate-x-0.5" />
    </a>
  );
}

export function SiteFooter() {
  const { copy } = useCopy();
  const lines = copy.footer.summary.split(/(?<=\.)\s+/);

  return (
    <footer id="site-footer" className="px-3 pb-3 md:px-5 md:pb-5">
      <div className="on-dark relative overflow-hidden rounded-[2rem] bg-brand-navy text-white">
        <div className="blueprint-grid-dark absolute inset-0" />
        <ServiceDial dark className="absolute -end-40 -top-40 hidden w-[34rem] opacity-[0.07] lg:block" />
        <div className="rainbow-rule relative h-1" />

        {/* Brand line + direct contact */}
        <div className="wrap relative grid gap-10 border-b border-white/10 py-14 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:py-16">
          <div>
            <div className="inline-block rounded-2xl bg-white px-4 py-3 shadow-xl">
              <Logo className="h-12" />
            </div>
            <p className="display display-md mt-7 max-w-md">
              {lines.map((line, index) => (
                <span key={line} className={cn("block", index === lines.length - 1 && "text-brand-yellow")}>
                  {line}
                </span>
              ))}
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            <li>
              <ContactTile
                href={`tel:${site.telLinks[0]}`}
                icon={<Phone aria-hidden="true" className="size-5" />}
                label={copy.ui.ctaHints.call}
                value={<span dir="ltr">{site.phones[0]}</span>}
              />
            </li>
            <li>
              <ContactTile
                href={`tel:${site.telLinks[1]}`}
                icon={<Phone aria-hidden="true" className="size-5" />}
                label={copy.common.call}
                value={<span dir="ltr">{site.phones[1]}</span>}
              />
            </li>
            <li>
              <ContactTile
                href={waLink(copy.ui.form.waIntervention)}
                external
                icon={<WhatsAppIcon className="size-5" />}
                label={copy.ui.ctaHints.whatsapp}
                value={copy.common.whatsapp}
              />
            </li>
            {site.email ? (
              <li>
                <ContactTile
                  href={`mailto:${site.email}`}
                  icon={<Mail aria-hidden="true" className="size-5" />}
                  label={copy.footer.contact}
                  value={<span className="break-all">{site.email}</span>}
                />
              </li>
            ) : (
              <li>
                <ContactTile
                  href={mapLink}
                  external
                  icon={<MapPin aria-hidden="true" className="size-5" />}
                  label={copy.ui.seeMap}
                  value={`${copy.zones.cities[0]} · ${copy.ui.workshopPin}`}
                />
              </li>
            )}
          </ul>
        </div>

        {/* Link columns */}
        <div className="wrap relative grid grid-cols-2 gap-x-8 gap-y-12 pt-14 pb-4 lg:grid-cols-[1fr_1.1fr_1.3fr_1fr]">
          <nav aria-label={copy.footer.links}>
            <h2 className={heading}>{copy.footer.links}</h2>
            <ul>
              {(["home", "services", "partnership", "about", "blog", "contact"] as const).map((id, index) => (
                <li key={id}>
                  <SiteLink to={pagePaths[id]} className={link}>
                    <span className="mono-tag w-5 text-white/35 transition-colors group-hover:text-brand-yellow">
                      {pad(index + 1)}
                    </span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                      {copy.nav[id]}
                    </span>
                  </SiteLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={copy.footer.services}>
            <h2 className={heading}>{copy.footer.services}</h2>
            <ul>
              {services.map((service) => (
                <li key={service.id} className={`tone-${service.tone}`}>
                  <SiteLink to={service.href} className={link}>
                    <span className="size-2.5 shrink-0 rounded-full bg-(--tint) ring-4 ring-(--tint)/15" />
                    <span className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                      {copy.serviceName(service.id)}
                    </span>
                  </SiteLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-1">
            <h2 className={heading}>{copy.footer.zones}</h2>
            <ul className="flex flex-wrap gap-2">
              {copy.zones.cities.map((city, index) => (
                <li
                  key={city}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-bold",
                    index === 0
                      ? "border-brand-orange bg-brand-orange text-brand-navy"
                      : "border-white/15 text-white/80",
                  )}
                >
                  <MapPin aria-hidden="true" className="size-3.5" />
                  {city}
                </li>
              ))}
            </ul>
            <a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex items-start gap-3 text-sm font-semibold text-white/70 transition-colors hover:text-white"
            >
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-orange" />
              {copy.contactPage.address}
            </a>
          </div>

          <div className="col-span-2 flex flex-col gap-8 lg:col-span-1">
            <div>
              <h2 className={heading}>{copy.ui.social}</h2>
              <SocialLinks className="grid size-11 place-items-center rounded-full border border-white/20 transition-colors hover:border-white hover:bg-white hover:text-brand-navy" />
            </div>
            <div className="flex items-center gap-3">
              <LanguageSwitch />
              <a
                href="#main"
                onClick={(event) => {
                  event.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="group flex h-10 items-center gap-2 rounded-full border border-white/20 ps-4 pe-1.5 text-sm font-bold transition-colors hover:bg-white hover:text-brand-navy"
              >
                {copy.ui.backToTop}
                <span className="grid size-7 place-items-center rounded-full bg-white/10 transition-transform group-hover:-translate-y-0.5 group-hover:bg-brand-navy group-hover:text-white">
                  <ArrowUp aria-hidden="true" className="size-4" />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Oversized wordmark: decorative, the logo above carries the name. */}
        <div aria-hidden="true" className="relative overflow-hidden">
          <p
            dir="ltr"
            className="text-stroke-white translate-y-[18%] text-center text-[clamp(2rem,8.2vw,9.5rem)] leading-none font-extrabold tracking-[-0.04em] whitespace-nowrap select-none"
          >
            ALL SERVICES PRO
          </p>
        </div>

        <div className="relative border-t border-white/10 bg-brand-navy">
          <div className="wrap flex flex-col gap-3 py-5 text-sm text-white/65 md:flex-row md:items-center md:justify-between md:pe-28">
            <p>
              © {new Date().getFullYear()} {site.name}. {copy.footer.copyright}
            </p>
            <ul className="flex flex-wrap gap-x-6">
              {(["legal", "privacy"] as const).map((id) => (
                <li key={id}>
                  <SiteLink to={pagePaths[id]} className="py-1 transition-colors hover:text-white">
                    {copy.footer[id]}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
