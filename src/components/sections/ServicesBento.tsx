import { Check } from "lucide-react";

import { DeviceArt } from "@/components/graphics/DeviceArt";
import { Reveal } from "@/components/motion/Reveal";
import { CtaLink } from "@/components/site/Cta";
import { SectionHeading, Tag } from "@/components/site/Heading";
import { Photo } from "@/components/site/Photo";
import { services } from "@/data/services";
import { useCopy } from "@/i18n";
import { pad } from "@/lib/spotlight";
import { cn } from "@/lib/utils";

/** The four services as cards that stack on top of each other while scrolling. */
export function ServicesBento() {
  const { copy } = useCopy();
  const { serviceSection, common, ui } = copy;
  return (
    <section className="section-y">
      <div className="wrap">
        <div className="grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
          <SectionHeading
            index="01"
            eyebrow={serviceSection.eyebrow}
            title={serviceSection.title}
            size="xl"
          />
          <Reveal delay={0.1}>
            <p className="text-lg text-muted-foreground lg:pb-2">{serviceSection.body}</p>
          </Reveal>
        </div>

        <ul className="mt-14 space-y-6 lg:mt-20 lg:space-y-10">
          {serviceSection.items.map((item, index) => {
            const service = services.find(({ id }) => id === item.id);
            if (!service) return null;
            const detail = copy.servicesPage.details[item.id];
            const flip = index % 2 === 1;
            return (
              <li
                key={item.id}
                className={`tone-${service.tone} lg:sticky`}
                style={{ top: `calc(6.5rem + ${index * 1.75}rem)` }}
              >
                <Reveal>
                  <article className="grid overflow-hidden rounded-[2rem] border border-border bg-white shadow-[0_30px_80px_-40px_color-mix(in_oklab,var(--brand-navy)_45%,transparent)] lg:min-h-[34rem] lg:grid-cols-2">
                    <div
                      className={cn(
                        "relative min-h-72 overflow-hidden",
                        flip && "lg:order-2",
                      )}
                    >
                      <Photo
                        id={`row-${item.id}`}
                        className="absolute inset-0 h-full w-full"
                      />
                      <div className="absolute start-5 bottom-5 flex items-center gap-3">
                        <span className="grid size-20 place-items-center rounded-2xl bg-white p-2.5 shadow-xl">
                          <DeviceArt id={item.id} live className="w-full" />
                        </span>
                        <Tag>{index % 2 === 0 ? ui.tags.home : ui.tags.workshop}</Tag>
                      </div>
                    </div>

                    <div className="relative flex flex-col p-7 md:p-12">
                      <div className="flex items-start justify-between gap-4">
                        <span className="rounded-full bg-(--tint-soft) px-3.5 py-1.5 text-sm font-bold text-(--tint-ink)">
                          {item.tag}
                        </span>
                        <span aria-hidden="true" className="numeral text-7xl md:text-8xl">
                          {pad(index + 1)}
                        </span>
                      </div>
                      <h3 className="display display-lg mt-6">{item.title}</h3>
                      <p className="mt-2 font-bold text-(--tint-ink)">{item.subtitle}</p>
                      <p className="mt-4 max-w-lg text-lg text-muted-foreground">{item.body}</p>
                      <ul className="mt-7 flex flex-wrap gap-2">
                        {detail.offers.map((offer) => (
                          <li
                            key={offer}
                            className="flex items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-sm font-semibold"
                          >
                            <Check
                              aria-hidden="true"
                              className="size-4 text-(--tint-ink)"
                              strokeWidth={3}
                            />
                            {offer}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto pt-9">
                        <CtaLink
                          to={service.href}
                          variant="secondary"
                          arrow
                          aria-label={`${common.learnMore} : ${item.title}`}
                        >
                          {common.learnMore}
                        </CtaLink>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
