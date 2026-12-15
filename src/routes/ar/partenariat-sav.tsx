import { createFileRoute } from "@tanstack/react-router";

import { PartnershipPage } from "@/components/pages/PartnershipPage";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/ar/partenariat-sav")({
  head: () => routeHead("ar", "partnership"),
  component: Page,
});

function Page() {
  return <PartnershipPage locale="ar" />;
}
