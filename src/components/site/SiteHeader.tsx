import { useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ChevronDown, Menu, Phone } from "lucide-react";
import { useEffect, useRef, useState, type FocusEvent } from "react";

import { site, waLink } from "@/config/site";
import { services } from "@/data/services";
import { pagePaths, stripLocale, useCopy } from "@/i18n";
import { pad } from "@/lib/spotlight";
import { cn } from "@/lib/utils";

import { CtaLink, DirectionalArrow } from "./Cta";
import { WhatsAppIcon } from "./icons";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { Photo } from "./Photo";
import { SiteLink } from "./SiteLink";
import { SocialLinks } from "./SocialLinks";

const navItem =
  "relative isolate flex h-11 items-center gap-1.5 rounded-full px-4 text-[0.95rem] font-bold whitespace-nowrap transition-colors hover:text-brand-navy";

function ActiveDot() {
  return (
    <span className="absolute bottom-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-brand-orange" />
  );
}

export function SiteHeader() {
  const { copy } = useCopy();
  const path = useLocation({ select: (location) => stripLocale(location.pathname) });
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const megaButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (current) => {
    const delta = current - (scrollY.getPrevious() ?? 0);
    setScrolled(current > 24);
    if (current < 160 || delta < -2) setHidden(false);
    else if (delta > 2) {
      setHidden(true);
      setMegaOpen(false);
    }
  });

  useEffect(() => {
    setScrolled(window.scrollY > 24);
    return () => clearTimeout(closeTimer.current);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMenuOpen(false);
    setHidden(false);
  }, [path]);

  const openMega = () => {
    clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const closeMegaSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 160);
  };

  const onServicesPage = path === pagePaths.services || services.some(({ href }) => href === path);
  const links = [
    { to: pagePaths.partnership, label: copy.nav.partnership },
    { to: pagePaths.about, label: copy.nav.about },
    { to: pagePaths.blog, label: copy.nav.blog },
    { to: pagePaths.contact, label: copy.nav.contact },
  ];

  const pill = (key: string) =>
    hovered === key && (
      <motion.span
        layoutId="nav-pill"
        transition={{ type: "spring", stiffness: 420, damping: 34 }}
        className="absolute inset-0 -z-1 rounded-full bg-secondary"
      />
    );

  return (
    <>
      <header
        onFocus={() => setHidden(false)}
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-transform duration-300",
          hidden && !menuOpen && "-translate-y-[calc(100%+1rem)]",
        )}
      >
        {/* Info bar: desktop only, folds away once the page scrolls. */}
        <div
          className={cn(
            "on-dark hidden overflow-hidden bg-brand-navy text-white transition-[height] duration-300 lg:block",
            scrolled ? "h-0" : "h-9",
          )}
        >
          <div className="wrap flex h-9 items-center justify-between gap-6 text-[0.8125rem] font-semibold">
            <p className="flex items-center gap-2.5 text-white/85">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-brand-green opacity-70" />
                <span className="relative size-2 rounded-full bg-brand-green" />
              </span>
              {copy.hero.support}
              <span aria-hidden="true" className="text-white/30">
                |
              </span>
              <span className="text-brand-yellow">{copy.hero.badge}</span>
            </p>
            <ul className="flex items-center gap-5">
              {site.phones.map((phone, index) => (
                <li key={phone}>
                  <a
                    href={`tel:${site.telLinks[index]}`}
                    className="flex items-center gap-1.5 text-white/85 transition-colors hover:text-white"
                  >
                    <Phone aria-hidden="true" className="size-3.5 text-brand-yellow" />
                    <span dir="ltr">{phone}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={waLink(copy.ui.form.waIntervention)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-white/85 transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="size-3.5 text-brand-green" />
                  {copy.common.whatsapp}
                </a>
              </li>
              <li aria-hidden="true" className="h-4 w-px bg-white/20" />
              <li>
                <SocialLinks className="grid size-7 place-items-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white [&_svg]:size-3.5" />
              </li>
            </ul>
          </div>
        </div>

        {/* Main bar: full width at the top, a floating pill once scrolled. */}
        <div className={cn("transition-[padding] duration-300", scrolled || megaOpen ? "px-3 pt-3" : "px-0 pt-0")}>
          <div
            className={cn(
              "relative mx-auto flex items-center justify-between gap-4 transition-all duration-300",
              scrolled || megaOpen
                ? "h-16 max-w-[1260px] rounded-full border border-white/70 bg-white/85 ps-4 pe-2 shadow-[0_18px_40px_-22px_color-mix(in_oklab,var(--brand-navy)_55%,transparent)] backdrop-blur-xl md:ps-5"
                : "wrap h-18 bg-transparent",
            )}
          >
            <Logo className={cn("transition-[height] duration-300", scrolled ? "h-9" : "h-11")} />

            <nav aria-label={copy.ui.mainNav} className="hidden lg:block">
              <ul className="flex items-center gap-0.5" onPointerLeave={() => setHovered(null)}>
                <li
                  onPointerEnter={(event) => {
                    setHovered("services");
                    if (event.pointerType === "mouse") openMega();
                  }}
                  onPointerLeave={(event) => event.pointerType === "mouse" && closeMegaSoon()}
                  onBlur={(event: FocusEvent<HTMLLIElement>) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setMegaOpen(false);
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== "Escape" || !megaOpen) return;
                    setMegaOpen(false);
                    megaButton.current?.focus();
                  }}
                >
                  <button
                    ref={megaButton}
                    type="button"
                    aria-expanded={megaOpen}
                    aria-controls="services-menu"
                    // A mouse has already opened it by hovering, so only keyboard and touch toggle.
                    onClick={(event) => {
                      const pointer = (event.nativeEvent as PointerEvent).pointerType;
                      if (pointer === "mouse") openMega();
                      else setMegaOpen((open) => !open);
                    }}
                    className={cn(navItem, "cursor-pointer", onServicesPage && "text-brand-blue")}
                  >
                    {pill("services")}
                    {copy.nav.services}
                    <ChevronDown
                      aria-hidden="true"
                      className={cn("size-4 transition-transform duration-300", megaOpen && "rotate-180")}
                    />
                    {onServicesPage && <ActiveDot />}
                  </button>
                </li>
                {links.map((link) => (
                  <li key={link.to} onPointerEnter={() => setHovered(link.to)}>
                    <SiteLink
                      to={link.to}
                      aria-current={path === link.to ? "page" : undefined}
                      className={cn(navItem, (path === link.to || (link.to === pagePaths.blog && path.startsWith("/blog/"))) && "text-brand-blue")}
                    >
                      {pill(link.to)}
                      {link.label}
                      {(path === link.to || (link.to === pagePaths.blog && path.startsWith("/blog/"))) && <ActiveDot />}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2.5">
              <LanguageSwitch />
              <CtaLink
                to={pagePaths.contact}
                hash="intervention"
                arrow
                className="hidden min-h-11 px-5 py-2 text-[0.95rem] whitespace-nowrap lg:inline-flex"
              >
                {copy.nav.request}
              </CtaLink>
              <button
                ref={menuButton}
                type="button"
                aria-label={copy.ui.menuOpen}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(true)}
                className="grid size-11 cursor-pointer place-items-center rounded-full bg-brand-navy text-white lg:hidden"
              >
                <Menu aria-hidden="true" className="size-5" />
              </button>
            </div>

            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  id="services-menu"
                  onPointerEnter={(event) => event.pointerType === "mouse" && openMega()}
                  onPointerLeave={(event) => event.pointerType === "mouse" && closeMegaSoon()}
                  initial={{ opacity: 0, y: -10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
                  className="absolute inset-x-0 top-full hidden origin-top pt-3 lg:block"
                >
                  <div className="grid grid-cols-[1fr_20rem] gap-3 rounded-[1.75rem] border border-border bg-white p-3 shadow-[0_40px_80px_-30px_color-mix(in_oklab,var(--brand-navy)_50%,transparent)]">
                    <div>
                      <ul className="grid grid-cols-2 gap-2">
                        {services.map((service, index) => {
                          const item = copy.serviceSection.items.find(({ id }) => id === service.id);
                          const current = path === service.href;
                          return (
                            <li key={service.id} className={`tone-${service.tone}`}>
                              <SiteLink
                                to={service.href}
                                onClick={() => setMegaOpen(false)}
                                onFocus={() => setMegaOpen(true)}
                                aria-current={current ? "page" : undefined}
                                className="group flex items-center gap-4 rounded-2xl p-2.5 transition-colors hover:bg-(--tint-soft) aria-[current=page]:bg-(--tint-soft)"
                              >
                                <span className="relative block w-24 shrink-0 overflow-hidden rounded-xl">
                                  <Photo
                                    id={`row-${service.id}`}
                                    className="aspect-4/3 transition-transform duration-500 group-hover:scale-110"
                                  />
                                  <span className="absolute inset-x-0 top-0 h-1 bg-(--tint)" />
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="mono-tag text-(--tint-ink)">{pad(index + 1)}</span>
                                  <span className="block leading-tight font-extrabold">{item?.title}</span>
                                  <span className="mt-0.5 block truncate text-sm text-muted-foreground">
                                    {item?.subtitle}
                                  </span>
                                </span>
                                <DirectionalArrow className="me-2 text-(--tint-ink) opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100 rtl:group-hover:-translate-x-0.5" />
                              </SiteLink>
                            </li>
                          );
                        })}
                      </ul>
                      <div className="mt-2 flex items-center justify-between border-t border-border px-3 pt-3 pb-1">
                        <SiteLink
                          to={pagePaths.services}
                          onClick={() => setMegaOpen(false)}
                          className="inline-flex items-center gap-2 py-1 font-bold text-brand-blue underline-offset-4 hover:underline"
                        >
                          {copy.common.allServices}
                          <DirectionalArrow />
                        </SiteLink>
                        <p className="text-sm font-semibold text-muted-foreground">{copy.hero.support}</p>
                      </div>
                    </div>
                    <SiteLink
                      to={pagePaths.partnership}
                      onClick={() => setMegaOpen(false)}
                      className="group on-dark relative flex flex-col justify-end overflow-hidden rounded-[1.4rem] bg-brand-navy p-5 text-white"
                    >
                      <Photo
                        id="hero-partenariat"
                        className="absolute inset-0 h-full w-full opacity-60 transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="photo-shade absolute inset-0" />
                      <span className="relative">
                        <span className="mono-tag text-brand-yellow">{copy.ui.tags.followUp}</span>
                        <span className="mt-2 block text-xl leading-tight font-extrabold">
                          {copy.audience.brandsTitle}
                        </span>
                        <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold">
                          {copy.sav.button}
                          <DirectionalArrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                        </span>
                      </span>
                    </SiteLink>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>
      <MobileMenu
        open={menuOpen}
        path={path}
        onClose={() => {
          setMenuOpen(false);
          menuButton.current?.focus();
        }}
      />
    </>
  );
}
