import { ServiceDial } from "@/components/graphics/ServiceDial";
import { Reveal } from "@/components/motion/Reveal";
import { CtaAnchor } from "@/components/site/Cta";
import { SectionHeading } from "@/components/site/Heading";
import { WhatsAppIcon } from "@/components/site/icons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { waLink } from "@/config/site";
import { useCopy } from "@/i18n";
import { pad } from "@/lib/spotlight";
import { cn } from "@/lib/utils";

interface Props {
  title?: string;
  index?: string;
  items: { question: string; answer: string }[];
  className?: string;
}

export function Faq({ title, index, items, className }: Props) {
  const { copy } = useCopy();
  return (
    <section className={cn("section-y", className)}>
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.55fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            {...(title
              ? { title }
              : { eyebrow: copy.faq.eyebrow, title: copy.faq.title, ...(index ? { index } : {}) })}
          />
          <Reveal delay={0.1} className="mt-9">
            <aside className="on-dark relative overflow-hidden rounded-[1.75rem] bg-brand-navy p-7 text-white">
              <ServiceDial dark className="absolute -end-24 -bottom-28 w-56 opacity-20" />
              <p className="relative text-xl font-extrabold">{copy.ui.faqAside.title}</p>
              <p className="relative mt-2 max-w-sm text-white/75">{copy.ui.faqAside.body}</p>
              <CtaAnchor
                variant="whatsapp"
                href={waLink(copy.ui.form.waIntervention)}
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-6"
              >
                <WhatsAppIcon className="size-5" />
                {copy.common.whatsapp}
              </CtaAnchor>
            </aside>
          </Reveal>
        </div>
        <Reveal>
          <Accordion type="single" collapsible defaultValue="q0" className="space-y-3">
            {items.map((item, i) => (
              <AccordionItem
                key={item.question}
                value={`q${i}`}
                className="rounded-[1.4rem] border border-border bg-white px-5 transition-shadow last:border-b data-[state=open]:shadow-[0_24px_60px_-34px_color-mix(in_oklab,var(--brand-navy)_45%,transparent)] md:px-7"
              >
                <AccordionTrigger className="group items-center gap-5 py-5 text-start text-lg font-bold hover:no-underline md:py-6 md:text-xl [&>svg]:hidden">
                  <span className="mono-tag w-7 shrink-0 text-brand-blue">{pad(i + 1)}</span>
                  <span className="flex-1 transition-colors group-hover:text-brand-blue">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative size-10 shrink-0 rounded-full bg-secondary text-brand-blue transition-colors group-data-[state=open]:bg-brand-blue group-data-[state=open]:text-white"
                  >
                    <span className="absolute inset-x-3 top-1/2 h-0.5 -translate-y-1/2 bg-current" />
                    <span className="absolute inset-y-3 left-1/2 w-0.5 -translate-x-1/2 bg-current transition-transform duration-300 group-data-[state=open]:scale-y-0" />
                  </span>
                </AccordionTrigger>
                <AccordionContent className="ps-12 pe-4 pb-6 text-base text-muted-foreground md:pe-14 md:text-lg">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
