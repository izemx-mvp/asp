export type Locale = "fr" | "ar";
export type ServiceId = "climatisation" | "electromenager" | "machines-a-cafe" | "electronique-tv";

export interface ServicePageCopy {
  eyebrow: string;
  title: string;
  intro: string;
  offers: string[];
  equipmentTitle: string;
  equipment: string[];
  issuesTitle: string;
  issues: string[];
  processTitle: string;
  process: string[];
  faq: { question: string; answer: string }[];
}

export interface SiteCopy {
  lang: string;
  dir: "ltr" | "rtl";
  nav: { home: string; services: string; partnership: string; about: string; contact: string; request: string; phone: string };
  common: { call: string; whatsapp: string; learnMore: string; allServices: string; homeService: string; workshop: string; close: string };
  hero: { eyebrow: string; title: string; highlight: string; body: string; primary: string; secondary: string; badge: string; support: string };
  serviceSection: { eyebrow: string; title: string; body: string; items: { id: ServiceId; title: string; subtitle: string; body: string; tag: string }[] };
  audience: { eyebrow: string; title: string; peopleTitle: string; peopleBody: string; peoplePoints: string[]; brandsTitle: string; brandsBody: string; brandsPoints: string[] };
  why: { eyebrow: string; title: string; items: { title: string; body: string }[] };
  stats: { eyebrow: string; title: string; items: { value: string; label: string }[] };
  process: { eyebrow: string; title: string; items: { title: string; body: string }[] };
  zones: { eyebrow: string; title: string; body: string; cities: string[] };
  sav: { eyebrow: string; title: string; body: string; button: string; note: string };
  faq: { eyebrow: string; title: string; items: { question: string; answer: string }[] };
  finalCta: { title: string; body: string; button: string };
  footer: { summary: string; links: string; services: string; zones: string; contact: string; legal: string; privacy: string; copyright: string };
  servicesPage: { eyebrow: string; title: string; body: string; details: Record<ServiceId, ServicePageCopy> };
  partnershipPage: { eyebrow: string; title: string; body: string; button: string; servicesTitle: string; services: string[]; pillarsTitle: string; pillars: { title: string; body: string }[]; processTitle: string; process: string[]; reportTitle: string; reportFields: { label: string; value: string }[]; formTitle: string; formBody: string; fields: Record<string, string>; submit: string };
  aboutPage: { eyebrow: string; title: string; body: string; storyTitle: string; story: string[]; commitmentsTitle: string; commitments: { title: string; body: string }[]; workshopTitle: string; workshopBody: string };
  contactPage: { eyebrow: string; title: string; body: string; formTitle: string; formBody: string; fields: Record<string, string>; submit: string; contactTitle: string; address: string; hoursNote: string };
  legalPage: { title: string; body: string[]; privacyTitle: string; privacyBody: string[] };
  serviceName(id: ServiceId): string;
}