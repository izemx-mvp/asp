import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/pages/AboutPage";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/a-propos")({
  head: () => routeHead("fr", "about"),
  component: Page,
});

function Page() {
  return <AboutPage locale="fr" />;
}
