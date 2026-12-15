import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/pages/ContactPage";
import { contactSearch } from "@/lib/contact-search";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/ar/contact")({
  validateSearch: contactSearch,
  head: () => routeHead("ar", "contact"),
  component: Page,
});

function Page() {
  const { service } = Route.useSearch();
  return <ContactPage locale="ar" service={service} />;
}
