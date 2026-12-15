import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/pages/AboutPage";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/ar/a-propos")({
  head: () => routeHead("ar", "about"),
  component: Page,
});

function Page() {
  return <AboutPage locale="ar" />;
}
