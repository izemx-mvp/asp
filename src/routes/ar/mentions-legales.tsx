import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/pages/LegalPage";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/ar/mentions-legales")({
  head: () => routeHead("ar", "legal"),
  component: Page,
});

function Page() {
  return <LegalPage locale="ar" kind="legal" />;
}
