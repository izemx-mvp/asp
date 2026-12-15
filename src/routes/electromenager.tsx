import { createFileRoute } from "@tanstack/react-router";

import { ServicePage } from "@/components/pages/ServicePage";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/electromenager")({
  head: () => routeHead("fr", "electromenager"),
  component: Page,
});

function Page() {
  return <ServicePage locale="fr" id="electromenager" />;
}
