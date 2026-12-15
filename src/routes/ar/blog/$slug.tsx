import { createFileRoute, notFound } from "@tanstack/react-router";

import { PostPage } from "@/components/pages/PostPage";
import { getPost } from "@/data/posts";

export const Route = createFileRoute("/ar/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [{ title: `${loaderData.content.ar.title} | All Services Pro` }] : [],
  }),
  component: Page,
});

function Page() {
  const post = Route.useLoaderData();
  return <PostPage locale="ar" post={post} />;
}
