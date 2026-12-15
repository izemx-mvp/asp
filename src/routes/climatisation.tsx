import { createFileRoute } from "@tanstack/react-router";

import { ServicePage } from "@/components/pages/ServicePage";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/climatisation")({
  head: () => routeHead("fr", "climatisation"),
  component: Page,
});

function Page() {
  return <ServicePage locale="fr" id="climatisation" />;
}
