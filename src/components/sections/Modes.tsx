import { House, Warehouse } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/site/Heading";
import { Photo } from "@/components/site/Photo";
import { useCopy } from "@/i18n";
import type { PhotoId } from "@/i18n/types";

/** "At home or in the workshop": two photo tiles. */
export function Modes({ index }: { index?: string }) {
  const { copy } = useCopy();
  const { modes } = copy.ui;
  const items: { icon: typeof House; title: string; body: string; photo: PhotoId }[] = [
    { icon: House, title: copy.common.homeService, body: modes.homeBody, photo: "atelier-4" },
    { icon: Warehouse, title: copy.common.workshop, body: modes.workshopBody, photo: "about-hero" },
  ];
  return (
    <section className="section-y">
      <div className="wrap">
        <SectionHeading {...(index ? { index, eyebrow: copy.servicesPage.eyebrow } : {})} title={modes.title} size="xl" />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1}>
              <article className="group on-dark relative flex min-h-[30rem] flex-col justify-end overflow-hidden rounded-[2rem] bg-brand-navy p-7 text-white md:p-10">
                <Photo
                  id={item.photo}
                  className="absolute inset-0 h-full w-full transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                />
                <div className="photo-shade absolute inset-0" />
                <div className="relative">
                  <span className="grid size-14 place-items-center rounded-2xl bg-brand-yellow text-brand-navy">
                    <item.icon aria-hidden="true" className="size-7" strokeWidth={2} />
                  </span>
                  <h3 className="display display-lg mt-6">{item.title}</h3>
                  <p className="mt-3 max-w-md text-lg text-white/80">{item.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
