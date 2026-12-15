import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/pages/ContactPage";
import { contactSearch } from "@/lib/contact-search";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/contact")({
  validateSearch: contactSearch,
  head: () => routeHead("fr", "contact"),
  component: Page,
});

function Page() {
  const { service } = Route.useSearch();
  return <ContactPage locale="fr" service={service} />;
}
