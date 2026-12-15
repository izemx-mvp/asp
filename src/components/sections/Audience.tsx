import { Check } from "lucide-react";
import type { ReactNode } from "react";

import { Reveal } from "@/components/motion/Reveal";
import { CtaLink } from "@/components/site/Cta";
import { SectionHeading } from "@/components/site/Heading";
import { Photo } from "@/components/site/Photo";
import { pagePaths, useCopy } from "@/i18n";
import type { PhotoId } from "@/i18n/types";
import { cn } from "@/lib/utils";

interface CardProps {
  photo: PhotoId;
  label: string;
  title: string;
  body: string;
  points: string[];
  cta: ReactNode;
  accent: string;
  className?: string;
  delay?: number;
}

function AudienceCard({ photo, label, title, body, points, cta, accent, className, delay = 0 }: CardProps) {
  return (
    <Reveal delay={delay} className={className ?? ""}>
      <article className="group on-dark relative flex h-full min-h-[44rem] flex-col justify-end overflow-hidden rounded-[2rem] bg-brand-navy p-7 text-white md:p-10">
        <Photo
          id={photo}
          className="absolute inset-0 h-full w-full transition-transform duration-[1.4s] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy from-35% via-brand-navy/70 via-60% to-transparent" />
        <div className="relative">
          <span className={cn("inline-block rounded-full px-3.5 py-1.5 text-sm font-extrabold text-brand-navy", accent)}>
            {label}
          </span>
          <h3 className="display display-lg mt-5 max-w-md">{title}</h3>
          <p className="mt-4 max-w-lg text-lg text-white/80">{body}</p>
          <ul className="mt-6 grid gap-2.5">
            {points.map((point) => (
              <li key={point} className="flex gap-3 font-semibold">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-white/15">
                  <Check aria-hidden="true" className="size-4" strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8">{cta}</div>
        </div>
      </article>
    </Reveal>
  );
}

export function Audience() {
  const { copy } = useCopy();
  const { audience, nav, sav, common, partnershipPage } = copy;
  return (
    <section className="section-y">
      <div className="wrap">
        <SectionHeading index="02" eyebrow={audience.eyebrow} title={audience.title} size="xl" className="max-w-3xl" />
        <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.12fr]">
          <AudienceCard
            photo="audience-particuliers"
            label={`${common.homeService} · ${common.workshop}`}
            title={audience.peopleTitle}
            body={audience.peopleBody}
            points={audience.peoplePoints}
            accent="bg-brand-yellow"
            className="lg:mt-16"
            cta={
              <CtaLink to={pagePaths.contact} hash="intervention" arrow>
                {nav.request}
              </CtaLink>
            }
          />
          <AudienceCard
            photo="audience-marques"
            label={partnershipPage.eyebrow}
            title={audience.brandsTitle}
            body={audience.brandsBody}
            points={audience.brandsPoints}
            accent="bg-white"
            delay={0.12}
            className="lg:mb-16"
            cta={
              <CtaLink to={pagePaths.partnership} variant="ghost" arrow>
                {sav.button}
              </CtaLink>
            }
          />
        </div>
      </div>
    </section>
  );
}
