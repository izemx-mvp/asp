export type Locale = "fr" | "ar";
export type ServiceId = "climatisation" | "electromenager" | "machines-a-cafe" | "electronique-tv";

export type PageId =
  "home" | "services" | ServiceId | "partnership" | "about" | "contact" | "blog" | "legal" | "privacy";

/** File names in src/assets/images, without the extension. */
export type PhotoId =
  | `hero-${ServiceId | "partenariat"}`
  | `row-${ServiceId}`
  | `audience-${"particuliers" | "marques"}`
  | `atelier-${1 | 2 | 3 | 4}`
  | `report-${1 | 2 | 3 | 4}`
  | `blog-${"climatisation" | "machines-a-cafe" | "sav-marques"}`
  | "about-hero";

export interface UiCopy {
  skip: string;
  mainNav: string;
  menuOpen: string;
  menuClose: string;
  intervention: string;
  backHome: string;
  example: string;
  seeMap: string;
  mapLabel: string;
  mapSeas: { atlantic: string; mediterranean: string };
  mapZone: string;
  workshopPin: string;
  social: string;
  offersTitle: string;
  otherServices: string;
  scroll: string;
  backToTop: string;
  blog: {
    eyebrow: string;
    title: string;
    body: string;
    all: string;
    brands: string;
    featured: string;
    readMore: string;
    minRead: string;
    toc: string;
    share: string;
    copyLink: string;
    copied: string;
    backToBlog: string;
    morePosts: string;
    ctaTitle: string;
    ctaBody: string;
    sampleNote: string;
  };
  faqAside: { title: string; body: string };
  ctaHints: { call: string; whatsapp: string; form: string };
  symptomAside: { title: string; body: string };
  storyLabel: string;
  modes: { title: string; homeBody: string; workshopBody: string };
  tags: { ok: string; followUp: string; workshop: string; home: string };
  report: { timeline: string[]; photos: string };
  form: {
    optional: string;
    otherCity: string;
    invalidPhone: string;
    invalidEmail: string;
    chooseService: string;
    chooseCity: string;
    chooseCities: string;
    fixErrors: string;
    successTitle: string;
    successBody: string;
    reopen: string;
    restart: string;
    sendEmail: string;
    waIntervention: string;
    waPartnership: string;
  };
  notFound: { title: string; body: string };
  error: { title: string; body: string; retry: string };
}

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
  nav: {
    home: string;
    services: string;
    partnership: string;
    about: string;
    contact: string; blog: string;
    request: string;
    phone: string;
  };
  common: {
    call: string;
    whatsapp: string;
    learnMore: string;
    allServices: string;
    homeService: string;
    workshop: string;
    close: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    highlight: string;
    body: string;
    primary: string;
    secondary: string;
    badge: string;
    support: string;
  };
  serviceSection: {
    eyebrow: string;
    title: string;
    body: string;
    items: { id: ServiceId; title: string; subtitle: string; body: string; tag: string }[];
  };
  audience: {
    eyebrow: string;
    title: string;
    peopleTitle: string;
    peopleBody: string;
    peoplePoints: string[];
    brandsTitle: string;
    brandsBody: string;
    brandsPoints: string[];
  };
  why: { eyebrow: string; title: string; items: { title: string; body: string }[] };
  stats: { eyebrow: string; title: string; items: { value: string; label: string }[] };
  process: { eyebrow: string; title: string; items: { title: string; body: string }[] };
  zones: { eyebrow: string; title: string; body: string; cities: string[] };
  sav: { eyebrow: string; title: string; body: string; button: string; note: string };
  faq: { eyebrow: string; title: string; items: { question: string; answer: string }[] };
  finalCta: { title: string; body: string; button: string };
  footer: {
    summary: string;
    links: string;
    services: string;
    zones: string;
    contact: string;
    legal: string;
    privacy: string;
    copyright: string;
  };
  servicesPage: {
    eyebrow: string;
    title: string;
    body: string;
    details: Record<ServiceId, ServicePageCopy>;
  };
  partnershipPage: {
    eyebrow: string;
    title: string;
    body: string;
    button: string;
    servicesTitle: string;
    services: string[];
    pillarsTitle: string;
    pillars: { title: string; body: string }[];
    processTitle: string;
    process: string[];
    reportTitle: string;
    reportFields: { label: string; value: string }[];
    formTitle: string;
    formBody: string;
    fields: Record<string, string>;
    submit: string;
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    body: string;
    storyTitle: string;
    story: string[];
    commitmentsTitle: string;
    commitments: { title: string; body: string }[];
    workshopTitle: string;
    workshopBody: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    body: string;
    formTitle: string;
    formBody: string;
    fields: Record<string, string>;
    submit: string;
    contactTitle: string;
    address: string;
    hoursNote: string;
  };
  legalPage: { title: string; body: string[]; privacyTitle: string; privacyBody: string[] };
  seo: Record<PageId, { title: string; description: string }>;
  ui: UiCopy;
  /** Alt text of every photo. */
  photos: Record<PhotoId, string>;
  serviceName(id: ServiceId): string;
}
