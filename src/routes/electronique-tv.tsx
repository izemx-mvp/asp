import { createFileRoute } from "@tanstack/react-router";

import { ServicePage } from "@/components/pages/ServicePage";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/electronique-tv")({
  head: () => routeHead("fr", "electronique-tv"),
  component: Page,
});

function Page() {
  return <ServicePage locale="fr" id="electronique-tv" />;
}
