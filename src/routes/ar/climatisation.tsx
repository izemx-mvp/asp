import { createFileRoute } from "@tanstack/react-router";

import { ServicePage } from "@/components/pages/ServicePage";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/ar/climatisation")({
  head: () => routeHead("ar", "climatisation"),
  component: Page,
});

function Page() {
  return <ServicePage locale="ar" id="climatisation" />;
}
