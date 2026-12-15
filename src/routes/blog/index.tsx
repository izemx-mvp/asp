import { createFileRoute } from "@tanstack/react-router";

import { BlogPage } from "@/components/pages/BlogPage";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/blog/")({
  head: () => routeHead("fr", "blog"),
  component: Page,
});

function Page() {
  return <BlogPage locale="fr" />;
}
