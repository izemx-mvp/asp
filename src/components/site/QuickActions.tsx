import { ClipboardList, Phone } from "lucide-react";
import { useEffect, useState } from "react";

import { site, waLink } from "@/config/site";
import { pagePaths, useCopy } from "@/i18n";
import { cn } from "@/lib/utils";

import { WhatsAppIcon } from "./icons";
import { SiteLink } from "./SiteLink";

export function FloatingWhatsApp() {
  const { copy } = useCopy();
  return (
    <a
      href={waLink(copy.ui.form.waIntervention)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.common.whatsapp}
      className="wa-pulse fixed end-6 bottom-6 z-30 hidden size-15 place-items-center rounded-full bg-brand-green text-brand-navy shadow-lg transition-transform hover:scale-105 md:grid"
    >
      <WhatsAppIcon className="size-7.5" />
    </a>
  );
}

/** Sticky phone bar. Slides away once the footer, which repeats these links, is visible. */
export function MobileActionBar() {
  const { copy } = useCopy();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) =>
      setHidden(entry?.isIntersecting ?? false),
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const action =
    "flex min-h-13 flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-bold";
  return (
    <div
      inert={hidden}
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 gap-2 border-t border-border bg-white px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] transition-transform duration-300 md:hidden",
        hidden && "translate-y-full",
      )}
    >
      <a href={`tel:${site.telLinks[0]}`} className={cn(action, "bg-secondary")}>
        <Phone aria-hidden="true" className="size-4.5" />
        {copy.common.call}
      </a>
      <a
        href={waLink(copy.ui.form.waIntervention)}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(action, "bg-brand-green")}
      >
        <WhatsAppIcon className="size-4.5" />
        {copy.common.whatsapp}
      </a>
      <SiteLink
        to={pagePaths.contact}
        hash="intervention"
        className={cn(action, "bg-brand-orange")}
      >
        <ClipboardList aria-hidden="true" className="size-4.5" />
        {copy.ui.intervention}
      </SiteLink>
    </div>
  );
}
