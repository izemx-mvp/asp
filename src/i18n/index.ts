import { useLocation } from "@tanstack/react-router";

import { ar } from "./ar";
import { fr } from "./fr";
import type { Locale, PageId, SiteCopy } from "./types";

/** Locale-free path of every page. The Arabic mirror lives under /ar. */
export const pagePaths: Record<PageId, string> = {
  home: "/",
  services: "/services",
  climatisation: "/climatisation",
  electromenager: "/electromenager",
  "machines-a-cafe": "/machines-a-cafe",
  "electronique-tv": "/electronique-tv",
  partnership: "/partenariat-sav",
  about: "/a-propos",
  contact: "/contact",
  blog: "/blog",
  legal: "/mentions-legales",
  privacy: "/confidentialite",
};

export const getCopy = (locale: Locale): SiteCopy => (locale === "ar" ? ar : fr);

export const localeFromPath = (pathname: string): Locale =>
  pathname === "/ar" || pathname.startsWith("/ar/") ? "ar" : "fr";

/** Removes the /ar prefix and any trailing slash. */
export const stripLocale = (pathname: string): string => {
  const bare = localeFromPath(pathname) === "ar" ? pathname.slice(3) : pathname;
  return bare.replace(/\/+$/, "") || "/";
};

export const localizePath = (locale: Locale, path: string): string => {
  const bare = stripLocale(path);
  if (locale === "fr") return bare;
  return bare === "/" ? "/ar" : `/ar${bare}`;
};

export function useLocale(): Locale {
  return useLocation({ select: (location) => localeFromPath(location.pathname) });
}

export function useCopy() {
  const locale = useLocale();
  return { locale, copy: getCopy(locale) };
}
