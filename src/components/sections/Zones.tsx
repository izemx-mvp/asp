import { MapPin } from "lucide-react";

import { MoroccoInset, ZonesMap } from "@/components/graphics/ZonesMap";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/site/Heading";
import { useCopy } from "@/i18n";
import { pad } from "@/lib/spotlight";
import { cn } from "@/lib/utils";

export function Zones({ className, index }: { className?: string; index?: string }) {
  const { copy } = useCopy();
  return (
    <section className={cn("section-y", className)}>
      <div className="wrap">
        <div className="on-dark blueprint-grid-dark grid overflow-hidden rounded-[2rem] bg-brand-navy text-white lg:grid-cols-[1fr_1.2fr]">
          <div className="p-7 md:p-12">
            <SectionHeading
              {...(index ? { index } : {})}
              eyebrow={copy.zones.eyebrow}
              title={copy.zones.title}
              body={copy.zones.body}
              dark
            />
            <Stagger as="ul" className="mt-9 border-t border-white/12">
              {copy.zones.cities.map((city, i) => (
                <StaggerItem
                  as="li"
                  key={city}
                  className="group flex items-center gap-4 border-b border-white/12 py-3.5 transition-colors hover:text-brand-yellow"
                >
                  <span className="mono-tag w-6 text-white/45">{pad(i + 1)}</span>
                  <MapPin
                    aria-hidden="true"
                    className={cn("size-4.5", i === 0 ? "text-brand-orange" : "text-brand-yellow/80")}
                  />
                  <span className="flex-1 text-lg font-bold">{city}</span>
                  {i === 0 && (
                    <span className="rounded-full bg-brand-orange px-3 py-1 text-xs font-extrabold text-brand-navy">
                      {copy.ui.workshopPin}
                    </span>
                  )}
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <Reveal className="relative m-3 min-h-[24rem] overflow-hidden rounded-[1.6rem] bg-[color-mix(in_oklab,var(--brand-blue)_9%,white)] md:m-4 md:min-h-[32rem] lg:ms-0">
            <ZonesMap className="absolute inset-0 h-full w-full" />
            <div className="absolute end-3 bottom-3 w-20 rounded-2xl border border-brand-navy/10 bg-white/95 p-1.5 shadow-lg md:end-4 md:bottom-4 md:w-28">
              <MoroccoInset className="w-full" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
