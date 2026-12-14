import type { ServiceId } from "../i18n/types";

export const services: { id: ServiceId; href: string; icon: "snow" | "home" | "coffee" | "tv"; tone: string }[] = [
  { id: "climatisation", href: "/climatisation", icon: "snow", tone: "blue" },
  { id: "electromenager", href: "/electromenager", icon: "home", tone: "green" },
  { id: "machines-a-cafe", href: "/machines-a-cafe", icon: "coffee", tone: "orange" },
  { id: "electronique-tv", href: "/electronique-tv", icon: "tv", tone: "red" },
];

export const servicePath = (locale: "fr" | "ar", id: ServiceId) =>
  `${locale === "ar" ? "/ar" : ""}/${id}`;