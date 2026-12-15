import { createFileRoute } from "@tanstack/react-router";

import { ServicePage } from "@/components/pages/ServicePage";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/ar/electronique-tv")({
  head: () => routeHead("ar", "electronique-tv"),
  component: Page,
});

function Page() {
  return <ServicePage locale="ar" id="electronique-tv" />;
}
