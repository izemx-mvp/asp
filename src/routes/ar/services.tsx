import { createFileRoute } from "@tanstack/react-router";

import { ServicesPage } from "@/components/pages/ServicesPage";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/ar/services")({
  head: () => routeHead("ar", "services"),
  component: Page,
});

function Page() {
  return <ServicesPage locale="ar" />;
}
