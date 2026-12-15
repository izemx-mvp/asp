import { ClipboardPen, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { ServiceDial } from "@/components/graphics/ServiceDial";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { DirectionalArrow } from "@/components/site/Cta";
import { WhatsAppIcon } from "@/components/site/icons";
import { SiteLink } from "@/components/site/SiteLink";
import { site, waLink } from "@/config/site";
import { pagePaths, useCopy } from "@/i18n";

const tile =
  "group flex h-full items-center gap-4 rounded-[1.4rem] border border-white/20 bg-white/8 p-5 text-white transition-colors duration-300 hover:bg-white hover:text-brand-navy md:p-6";

function TileBody({ icon, label, hint }: { icon: ReactNode; label: ReactNode; hint: string }) {
  return (
    <>
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-brand-navy transition-colors group-hover:bg-brand-blue group-hover:text-white">
        {icon}
      </span>
      <span className="flex-1">
        <span className="block text-lg font-extrabold">{label}</span>
        <span className="block text-sm opacity-75">{hint}</span>
      </span>
      <DirectionalArrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
    </>
  );
}

export function FinalCta() {
  const { copy } = useCopy();
  const { finalCta, ui, common, nav } = copy;
  return (
    <section className="px-3 pt-4 pb-20 md:px-5 lg:pb-28">
      <Reveal className="on-dark relative overflow-hidden rounded-[2rem] bg-brand-blue text-white">
        <div className="blueprint-grid-dark absolute inset-0" />
        <ServiceDial
          dark
          className="absolute -end-16 -top-16 hidden w-[36rem] opacity-30 md:block"
        />
        <div className="wrap relative py-16 md:py-24">
          <h2 className="display display-2xl max-w-[14ch]">{finalCta.title}</h2>
          <p className="mt-6 max-w-xl text-lg text-white/90 md:text-xl">{finalCta.body}</p>
          <div className="rainbow-rule mt-10 h-1 w-40 rounded-full" />
          <Stagger as="ul" className="mt-10 grid gap-3 md:grid-cols-3">
            <StaggerItem as="li">
              <SiteLink to={pagePaths.contact} hash="intervention" className={tile}>
                <TileBody
                  icon={<ClipboardPen aria-hidden="true" className="size-5" />}
                  label={nav.request}
                  hint={ui.ctaHints.form}
                />
              </SiteLink>
            </StaggerItem>
            <StaggerItem as="li">
              <a href={`tel:${site.telLinks[0]}`} className={tile}>
                <TileBody
                  icon={<Phone aria-hidden="true" className="size-5" />}
                  label={<span dir="ltr">{site.phones[0]}</span>}
                  hint={ui.ctaHints.call}
                />
              </a>
            </StaggerItem>
            <StaggerItem as="li">
              <a
                href={waLink(ui.form.waIntervention)}
                target="_blank"
                rel="noopener noreferrer"
                className={tile}
              >
                <TileBody
                  icon={<WhatsAppIcon className="size-5" />}
                  label={common.whatsapp}
                  hint={ui.ctaHints.whatsapp}
                />
              </a>
            </StaggerItem>
          </Stagger>
        </div>
      </Reveal>
    </section>
  );
}
