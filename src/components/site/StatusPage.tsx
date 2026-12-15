import type { ReactNode } from "react";

import { ServiceDial } from "@/components/graphics/ServiceDial";
import { pagePaths, useCopy } from "@/i18n";

import { CtaLink } from "./Cta";

interface Props {
  title: string;
  body: string;
  code?: string;
  action?: ReactNode;
}

/** Shared layout of the 404 and error pages. */
export function StatusPage({ title, body, code, action }: Props) {
  const { copy } = useCopy();
  return (
    <section className="relative flex min-h-[90vh] items-center pt-28 pb-20">
      <div className="blueprint-grid grid-fade absolute inset-0" />
      <div className="wrap relative grid items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <div>
          {code && <p className="text-2xl font-extrabold text-brand-blue">{code}</p>}
          <h1 className="display display-xl mt-2">{title}</h1>
          <p className="mt-5 max-w-lg text-lg text-muted-foreground">{body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {action}
            <CtaLink to="/" variant={action ? "secondary" : "primary"}>
              {copy.ui.backHome}
            </CtaLink>
            <CtaLink to={pagePaths.contact} variant="secondary">
              {copy.nav.contact}
            </CtaLink>
          </div>
        </div>
        <ServiceDial className="mx-auto w-full max-w-72 md:max-w-sm" />
      </div>
    </section>
  );
}
