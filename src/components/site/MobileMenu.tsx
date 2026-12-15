import { AnimatePresence, motion } from "framer-motion";
import { Phone, X } from "lucide-react";
import { useEffect, useRef, type KeyboardEvent } from "react";

import { site, waLink } from "@/config/site";
import { services } from "@/data/services";
import { pagePaths, useCopy } from "@/i18n";
import { pad } from "@/lib/spotlight";
import { cn } from "@/lib/utils";

import { CtaAnchor, CtaLink } from "./Cta";
import { WhatsAppIcon } from "./icons";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { Photo } from "./Photo";
import { SiteLink } from "./SiteLink";

const list = { hidden: {}, shown: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } } };

export function MobileMenu({
  open,
  path,
  onClose,
}: {
  open: boolean;
  path: string;
  onClose: () => void;
}) {
  const { copy, locale } = useCopy();
  const panel = useRef<HTMLDivElement>(null);
  const item = {
    hidden: { opacity: 0, x: locale === "ar" ? 24 : -24 },
    shown: { opacity: 1, x: 0, transition: { duration: 0.35 } },
  };

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("[data-close]")?.focus();
    // The menu only exists below the lg breakpoint; don't keep the page locked after a resize.
    const desktop = window.matchMedia("(min-width: 64rem)");
    desktop.addEventListener("change", onClose);
    return () => {
      document.documentElement.style.overflow = "";
      desktop.removeEventListener("change", onClose);
    };
    // onClose is recreated on each render; depending on it would steal focus.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") return onClose();
    if (event.key !== "Tab" || !panel.current) return;
    const focusable = panel.current.querySelectorAll<HTMLElement>("a[href], button");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label={copy.ui.mainNav}
          data-lenis-prevent
          onKeyDown={onKeyDown}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-background lg:hidden"
        >
          <div className="wrap flex h-18 shrink-0 items-center justify-between gap-4">
            <Logo onClick={onClose} />
            <div className="flex items-center gap-3">
              <LanguageSwitch />
              <button
                type="button"
                data-close
                aria-label={copy.ui.menuClose}
                onClick={onClose}
                className="grid size-11 cursor-pointer place-items-center rounded-full bg-brand-navy text-white"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
          </div>
          <div className="rainbow-rule h-0.5 shrink-0" />
          <motion.nav
            aria-label={copy.ui.mainNav}
            initial="hidden"
            animate="shown"
            variants={list}
            className="wrap flex-1 py-5"
          >
            <ul>
              {(["home", "services", "partnership", "about", "blog", "contact"] as const).map((id, index) => (
                <motion.li key={id} variants={item} className="border-b border-border">
                  <SiteLink
                    to={pagePaths[id]}
                    onClick={onClose}
                    aria-current={path === pagePaths[id] ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-4 py-3.5 text-[1.75rem] leading-tight font-extrabold",
                      path === pagePaths[id] && "text-brand-blue",
                    )}
                  >
                    <span className="mono-tag w-6 text-muted-foreground">{pad(index + 1)}</span>
                    <span className="flex-1">{copy.nav[id]}</span>
                    {path === pagePaths[id] && <span className="size-2 rounded-full bg-brand-orange" />}
                  </SiteLink>
                </motion.li>
              ))}
            </ul>
            <ul className="mt-6 grid grid-cols-2 gap-2.5">
              {services.map((service) => (
                <motion.li key={service.id} variants={item} className={`tone-${service.tone}`}>
                  <SiteLink
                    to={service.href}
                    onClick={onClose}
                    className="relative flex aspect-[4/3] items-end overflow-hidden rounded-2xl bg-brand-navy p-3 text-sm leading-tight font-extrabold text-white"
                  >
                    <Photo id={`row-${service.id}`} className="absolute inset-0 h-full w-full" />
                    <span className="photo-shade absolute inset-0" />
                    <span className="absolute inset-x-0 top-0 h-1 bg-(--tint)" />
                    <span className="relative">{copy.serviceName(service.id)}</span>
                  </SiteLink>
                </motion.li>
              ))}
            </ul>
            <motion.p variants={item} className="mt-5 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
              <span className="size-2 rounded-full bg-brand-green" />
              {copy.hero.support}
            </motion.p>
          </motion.nav>
          <div className="wrap grid shrink-0 grid-cols-2 gap-2.5 pb-6">
            <CtaLink
              to={pagePaths.contact}
              hash="intervention"
              onClick={onClose}
              className="col-span-2"
            >
              {copy.nav.request}
            </CtaLink>
            <CtaAnchor href={`tel:${site.telLinks[0]}`}>
              <Phone aria-hidden="true" className="size-4.5" />
              {copy.common.call}
            </CtaAnchor>
            <CtaAnchor
              variant="whatsapp"
              href={waLink(copy.ui.form.waIntervention)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="size-5" />
              {copy.common.whatsapp}
            </CtaAnchor>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
