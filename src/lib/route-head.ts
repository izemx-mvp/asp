import { services } from "../data/services";
import { getCopy, localizePath, pagePaths } from "../i18n";
import type { Locale, PageId } from "../i18n/types";
import { pageHead } from "./seo";

/** Builds a route's head() from the page's SEO copy, with FAQ data where the page shows a FAQ. */
export function routeHead(locale: Locale, page: PageId) {
  const copy = getCopy(locale);
  const { title, description } = copy.seo[page];
  const service = services.find(({ id }) => id === page);
  const faqs = service
    ? copy.servicesPage.details[service.id].faq
    : page === "home"
      ? copy.faq.items
      : undefined;
  return pageHead(locale, localizePath(locale, pagePaths[page]), title, description, faqs);
}
