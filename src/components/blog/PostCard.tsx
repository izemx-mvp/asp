import { DirectionalArrow } from "@/components/site/Cta";
import { Photo } from "@/components/site/Photo";
import { SiteLink } from "@/components/site/SiteLink";
import { formatDate, readingTime, type Post } from "@/data/posts";
import { useCopy } from "@/i18n";
import { cn } from "@/lib/utils";

import { topicMeta } from "./topic";

export const postPath = (slug: string) => `/blog/${slug}`;

export function PostMeta({ post, className }: { post: Post; className?: string }) {
  const { copy, locale } = useCopy();
  return (
    <p className={cn("flex flex-wrap items-center gap-x-2 text-sm font-semibold", className)}>
      <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
      <span aria-hidden="true">·</span>
      <span>
        {readingTime(post.content[locale])} {copy.ui.blog.minRead}
      </span>
    </p>
  );
}

export function TopicPill({ post, className }: { post: Post; className?: string }) {
  const { copy } = useCopy();
  const topic = topicMeta(post.topic, copy);
  return (
    <span
      className={cn(
        topic.tone,
        "inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-(--tint-ink) shadow-sm",
        className,
      )}
    >
      <span className="size-2 rounded-full bg-(--tint)" />
      {topic.label}
    </span>
  );
}

/** Article card: photo, topic, date, title and excerpt. The whole card is the link. */
export function PostCard({ post, className }: { post: Post; className?: string }) {
  const { copy, locale } = useCopy();
  const content = post.content[locale];
  return (
    <article className={cn("group relative flex h-full flex-col", className)}>
      <div className="relative overflow-hidden rounded-[1.5rem]">
        <Photo
          id={post.photo}
          className="aspect-4/3 transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <TopicPill post={post} className="absolute start-4 top-4" />
      </div>
      <div className="flex flex-1 flex-col px-1 pt-5">
        <PostMeta post={post} className="text-muted-foreground" />
        <h3 className="mt-2 text-xl leading-snug font-extrabold transition-colors group-hover:text-brand-blue md:text-2xl">
          <SiteLink to={postPath(post.slug)} className="after:absolute after:inset-0">
            {content.title}
          </SiteLink>
        </h3>
        <p className="mt-3 line-clamp-3 text-muted-foreground">{content.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 font-bold text-brand-blue">
          {copy.ui.blog.readMore}
          <DirectionalArrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
        </span>
      </div>
    </article>
  );
}
