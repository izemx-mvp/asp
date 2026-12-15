import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { PostCard, PostMeta, TopicPill, postPath } from "@/components/blog/PostCard";
import { topicMeta } from "@/components/blog/topic";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";
import { DirectionalArrow } from "@/components/site/Cta";
import { Eyebrow, Tag } from "@/components/site/Heading";
import { Photo } from "@/components/site/Photo";
import { SiteLink } from "@/components/site/SiteLink";
import { posts, type Post } from "@/data/posts";
import { getCopy } from "@/i18n";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/utils";

const ease = [0.2, 0.7, 0.2, 1] as const;

export function BlogPage({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const { blog } = copy.ui;
  const [filter, setFilter] = useState<Post["topic"] | "all">("all");
  const topics = [...new Set(posts.map((post) => post.topic))];
  const shown = filter === "all" ? posts : posts.filter((post) => post.topic === filter);
  const [featured, ...rest] = shown;

  return (
    <>
      <section className="relative overflow-hidden pt-18">
        <div className="blueprint-grid grid-fade absolute inset-0" />
        <div className="wrap relative pt-12 pb-10 lg:pt-20">
          <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <Eyebrow>{blog.eyebrow}</Eyebrow>
              <motion.h1
                initial={{ y: 24 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease }}
                className="display display-2xl mt-6"
              >
                {blog.title}
              </motion.h1>
            </div>
            <p className="text-lg text-muted-foreground md:text-xl">{blog.body}</p>
          </div>

          <ul className="mt-10 flex flex-wrap gap-2" aria-label={blog.all}>
            {(["all", ...topics] as const).map((topic) => {
              const active = filter === topic;
              const meta = topic === "all" ? null : topicMeta(topic, copy);
              return (
                <li key={topic} className={meta?.tone}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(topic)}
                    className={cn(
                      "flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 font-bold transition-colors",
                      active
                        ? "border-brand-navy bg-brand-navy text-white"
                        : "border-border bg-white hover:border-brand-navy/40",
                    )}
                  >
                    {meta && <span className="size-2.5 rounded-full bg-(--tint)" />}
                    {meta ? meta.label : blog.all}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="wrap pb-20 lg:pb-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease }}
          >
            {featured && (
              <article className="group relative grid overflow-hidden rounded-[2rem] border border-border bg-white shadow-[0_30px_80px_-45px_color-mix(in_oklab,var(--brand-navy)_45%,transparent)] lg:grid-cols-[1.35fr_1fr]">
                <div className="relative min-h-72 overflow-hidden">
                  <Photo
                    id={featured.photo}
                    priority
                    className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <Tag className="absolute start-5 top-5">{blog.featured}</Tag>
                </div>
                <div className="flex flex-col p-7 md:p-10 lg:p-12">
                  <TopicPill post={featured} className="self-start" />
                  <h2 className="display display-lg mt-6 transition-colors group-hover:text-brand-blue">
                    <SiteLink to={postPath(featured.slug)} className="after:absolute after:inset-0">
                      {featured.content[locale].title}
                    </SiteLink>
                  </h2>
                  <p className="mt-4 text-lg text-muted-foreground">
                    {featured.content[locale].excerpt}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                    <PostMeta post={featured} className="text-muted-foreground" />
                    <span className="inline-flex items-center gap-2 font-bold text-brand-blue">
                      {blog.readMore}
                      <span className="grid size-10 place-items-center rounded-full bg-brand-orange text-brand-navy transition-transform group-hover:scale-110">
                        <DirectionalArrow />
                      </span>
                    </span>
                  </div>
                </div>
              </article>
            )}

            {rest.length > 0 && (
              <Stagger
                as="ul"
                className={cn(
                  "mt-14 grid gap-x-6 gap-y-14 md:grid-cols-2",
                  rest.length > 2 && "lg:grid-cols-3",
                )}
              >
                {rest.map((post) => (
                  <StaggerItem as="li" key={post.slug}>
                    <PostCard post={post} />
                  </StaggerItem>
                ))}
              </Stagger>
            )}
          </motion.div>
        </AnimatePresence>
      </section>

      <FinalCta />
    </>
  );
}
