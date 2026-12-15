import { Award, Handshake, House, MapPinned, MessageSquareText, Shapes } from "lucide-react";

import { ServiceDial } from "@/components/graphics/ServiceDial";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/site/Heading";
import { site } from "@/config/site";
import { useCopy } from "@/i18n";
import { pad, trackSpotlight } from "@/lib/spotlight";
import { cn } from "@/lib/utils";

const icons = [Award, Shapes, House, MessageSquareText, MapPinned, Handshake];
const tones = ["tone-blue", "tone-green", "tone-orange", "tone-red", "tone-blue"];

export function Why() {
  const { copy } = useCopy();
  const [first, ...rest] = copy.why.items;
  return (
    <section className="on-dark blueprint-grid-dark section-y relative overflow-hidden bg-brand-navy text-white">
      <div className="wrap">
        <SectionHeading index="03" eyebrow={copy.why.eyebrow} title={copy.why.title} dark size="xl" className="max-w-3xl" />

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          {first && (
            <Reveal className="lg:col-span-5">
              <article
                onPointerMove={trackSpotlight}
                className="spotlight tone-blue relative flex h-full min-h-[26rem] flex-col justify-between overflow-hidden rounded-[2rem] border border-white/12 bg-white/[0.04] p-8 md:p-10"
              >
                <ServiceDial dark className="absolute -end-24 -bottom-28 hidden w-96 opacity-25 md:block" />
                <p className="relative text-[7rem] leading-none font-extrabold text-brand-yellow md:text-[9rem]">
                  <CountUp value={site.experienceYears} />
                </p>
                <div className="relative">
                  <h3 className="display display-md">{first.title}</h3>
                  <p className="mt-3 max-w-sm text-lg text-white/75">{first.body}</p>
                </div>
              </article>
            </Reveal>
          )}
          <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {rest.map((item, index) => {
              const Icon = icons[index + 1] ?? Award;
              const wide = index === rest.length - 1 && rest.length % 2 === 1;
              return (
                <StaggerItem as="li" key={item.title} className={cn(wide && "sm:col-span-2")}>
                  <article
                    onPointerMove={trackSpotlight}
                    className={cn(
                      "spotlight relative flex h-full flex-col gap-8 rounded-[1.5rem] border border-white/12 bg-white/[0.04] p-6 transition-colors hover:border-white/25 md:p-7",
                      tones[index],
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid size-12 place-items-center rounded-2xl bg-(--tint) text-white">
                        <Icon aria-hidden="true" className="size-6" strokeWidth={2} />
                      </span>
                      <span className="mono-tag text-white/45">{pad(index + 2)}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold">{item.title}</h3>
                      <p className="mt-2 text-white/70">{item.body}</p>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
