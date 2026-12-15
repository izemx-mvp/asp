import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/pages/HomePage";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/")({
  head: () => routeHead("fr", "home"),
  component: Page,
});

function Page() {
  return <HomePage locale="fr" />;
}
