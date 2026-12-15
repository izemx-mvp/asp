import { createFileRoute } from "@tanstack/react-router";

import { ServicePage } from "@/components/pages/ServicePage";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/machines-a-cafe")({
  head: () => routeHead("fr", "machines-a-cafe"),
  component: Page,
});

function Page() {
  return <ServicePage locale="fr" id="machines-a-cafe" />;
}
