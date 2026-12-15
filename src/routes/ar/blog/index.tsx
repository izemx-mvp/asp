import { createFileRoute } from "@tanstack/react-router";

import { BlogPage } from "@/components/pages/BlogPage";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/ar/blog/")({
  head: () => routeHead("ar", "blog"),
  component: Page,
});

function Page() {
  return <BlogPage locale="ar" />;
}
