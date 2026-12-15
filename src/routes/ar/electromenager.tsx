import { createFileRoute } from "@tanstack/react-router";

import { ServicePage } from "@/components/pages/ServicePage";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/ar/electromenager")({
  head: () => routeHead("ar", "electromenager"),
  component: Page,
});

function Page() {
  return <ServicePage locale="ar" id="electromenager" />;
}
