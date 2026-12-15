import { createFileRoute } from "@tanstack/react-router";

import { ServicePage } from "@/components/pages/ServicePage";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/ar/machines-a-cafe")({
  head: () => routeHead("ar", "machines-a-cafe"),
  component: Page,
});

function Page() {
  return <ServicePage locale="ar" id="machines-a-cafe" />;
}
