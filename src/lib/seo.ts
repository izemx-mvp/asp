import { site } from "../config/site";
import type { Locale } from "../i18n/types";

export function pageHead(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  faqs?: { question: string; answer: string }[],
) {
  const frPath = path.startsWith("/ar/") ? path.slice(3) : path === "/ar" ? "/" : path;
  const arPath = frPath === "/" ? "/ar" : `/ar${frPath}`;
  const canonical = `${site.url}${locale === "ar" ? arPath : frPath}`;
  const localTitle = `${title} | All Services Pro`;
  const business = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    url: site.url,
    sameAs: [...Object.values(site.socials), site.googleBusiness],
    hasMap: site.googleBusiness,
    description,
    telephone: site.phones.map((phone) => `+212${phone.replaceAll(" ", "").replace(/^0/, "")}`),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Imm. C2, magasin n°13, Al Mansour 5",
      postalCode: "50050",
      addressLocality: site.city,
      addressCountry: "MA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.coordinates.latitude,
      longitude: site.coordinates.longitude,
    },
    areaServed: site.zones,
  };
  const faqSchema = faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      }
    : null;

  return {
    meta: [
      { title: localTitle },
      { name: "description", content: description },
      { property: "og:title", content: localTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical },
      { property: "og:locale", content: locale === "ar" ? "ar_MA" : "fr_MA" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: canonical },
      { rel: "alternate", hrefLang: "fr-MA", href: `${site.url}${frPath}` },
      { rel: "alternate", hrefLang: "ar-MA", href: `${site.url}${arPath}` },
      { rel: "alternate", hrefLang: "x-default", href: `${site.url}${frPath}` },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(business) },
      ...(faqSchema ? [{ type: "application/ld+json", children: JSON.stringify(faqSchema) }] : []),
    ],
  };
}
