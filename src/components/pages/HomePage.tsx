import { Audience } from "@/components/sections/Audience";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { SavTeaser } from "@/components/sections/SavTeaser";
import { ServicesBento } from "@/components/sections/ServicesBento";
import { Stats } from "@/components/sections/Stats";
import { Why } from "@/components/sections/Why";
import { Zones } from "@/components/sections/Zones";
import { getCopy } from "@/i18n";
import type { Locale } from "@/i18n/types";

export function HomePage({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  return (
    <>
      <Hero />
      <ServicesBento />
      <Stats />
      <Audience />
      <Why />
      <Process
        index="04"
        eyebrow={copy.process.eyebrow}
        title={copy.process.title}
        steps={copy.process.items}
      />
      <Zones index="05" className="pt-0" />
      <SavTeaser />
      <Faq index="06" items={copy.faq.items} />
      <FinalCta />
    </>
  );
}
