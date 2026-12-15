import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/pages/LegalPage";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/mentions-legales")({
  head: () => routeHead("fr", "legal"),
  component: Page,
});

function Page() {
  return <LegalPage locale="fr" kind="legal" />;
}
