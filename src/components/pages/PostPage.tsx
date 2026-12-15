import { motion } from "framer-motion";
import { Check, Copy, Facebook, Lightbulb, Linkedin } from "lucide-react";
import { useEffect, useState } from "react";

import { PostCard, PostMeta, TopicPill } from "@/components/blog/PostCard";
import { topicMeta } from "@/components/blog/topic";
import { ServiceDial } from "@/components/graphics/ServiceDial";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CtaLink, DirectionalArrow } from "@/components/site/Cta";
import { Tag } from "@/components/site/Heading";
import { WhatsAppIcon } from "@/components/site/icons";
import { Photo } from "@/components/site/Photo";
import { SiteLink } from "@/components/site/SiteLink";
import { posts, type Post, type PostBlock } from "@/data/posts";
import { getCopy, pagePaths } from "@/i18n";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/utils";

const ease = [0.2, 0.7, 0.2, 1] as const;

function Block({ block }: { block: PostBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={block.id} className="display display-md scroll-mt-32 pt-6 text-brand-navy">
          {block.text}
        </h2>
      );
    case "list":
      return (
        <ul className="space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-lg">
              <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-(--tint-soft) text-(--tint-ink)">
                <Check aria-hidden="true" className="size-4" strokeWidth={3} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      );
    case "tip":
      return (
        <aside className="flex gap-4 rounded-[1.4rem] border border-(--tint)/30 bg-(--tint-soft) p-6">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-(--tint) text-white">
            <Lightbulb aria-hidden="true" className="size-5" />
          </span>
          <div>
            <p className="font-extrabold text-brand-navy">{block.title}</p>
            <p className="mt-1 text-brand-navy/80">{block.text}</p>
          </div>
        </aside>
      );
    case "quote":
      return (
        <blockquote className="relative py-4 ps-6">
          <span className="rainbow-rule absolute inset-y-0 start-0 w-1 rounded-full" />
          <p className="display display-md text-brand-blue">{block.text}</p>
        </blockquote>
      );
    default:
      return <p className="text-lg leading-relaxed text-brand-navy/85">{block.text}</p>;
  }
}

/** Highlights the table-of-contents entry of the section being read. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );
    ids.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

function ShareLinks({ title, locale }: { title: string; locale: Locale }) {
  const copy = getCopy(locale);
  const [copied, setCopied] = useState(false);
  const url = window.location.href;
  const button =
    "grid size-11 place-items-center rounded-full border border-border bg-white text-brand-navy transition-colors hover:border-brand-blue hover:text-brand-blue";
  return (
    <div className="flex items-center gap-2">
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className={button}
      >
        <WhatsAppIcon className="size-5" />
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className={button}
      >
        <Facebook aria-hidden="true" className="size-5" />
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className={button}
      >
        <Linkedin aria-hidden="true" className="size-5" />
      </a>
      <button
        type="button"
        onClick={() => {
          void navigator.clipboard?.writeText(url).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          });
        }}
        aria-label={copied ? copy.ui.blog.copied : copy.ui.blog.copyLink}
        className={cn(button, "cursor-pointer", copied && "border-brand-green text-brand-green")}
      >
        {copied ? <Check aria-hidden="true" className="size-5" /> : <Copy aria-hidden="true" className="size-5" />}
      </button>
      <span role="status" className="sr-only">
        {copied ? copy.ui.blog.copied : ""}
      </span>
    </div>
  );
}

export function PostPage({ locale, post }: { locale: Locale; post: Post }) {
  const copy = getCopy(locale);
  const { blog } = copy.ui;
  const content = post.content[locale];
  const topic = topicMeta(post.topic, copy);
  const sections = content.blocks.filter((block) => block.type === "h2");
  const ids = sections.map((section) => section.id);
  const active = useActiveSection(ids);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const others = posts.filter((other) => other.slug !== post.slug);

  return (
    <div className={topic.tone}>
      <section className="relative overflow-hidden pt-18">
        <div className="blueprint-grid grid-fade absolute inset-0" />
        <div className="wrap relative pt-10 pb-10 lg:pt-16">
          <nav aria-label={copy.nav.blog} className="flex flex-wrap items-center gap-2 text-sm font-bold text-brand-navy/60">
            <SiteLink to={pagePaths.blog} className="inline-flex items-center gap-1.5 hover:text-brand-blue">
              <DirectionalArrow className="rotate-180" />
              {blog.backToBlog}
            </SiteLink>
          </nav>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <TopicPill post={post} />
            <Tag>{blog.sampleNote}</Tag>
          </div>
          <motion.h1
            initial={{ y: 24 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="display display-xl mt-6 max-w-4xl"
          >
            {content.title}
          </motion.h1>
          <p className="mt-6 max-w-3xl text-lg text-muted-foreground md:text-xl">{content.excerpt}</p>
          <PostMeta post={post} className="mt-6 text-brand-navy/70" />
        </div>
        <div className="px-3 md:px-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease }}
            className="relative overflow-hidden rounded-[2rem]"
          >
            <Photo id={post.photo} priority className="aspect-4/3 md:aspect-[21/9]" />
            <span className="absolute inset-x-0 bottom-0 h-1.5 bg-(--tint)" />
          </motion.div>
        </div>
      </section>

      <section className="wrap grid gap-14 py-16 lg:grid-cols-[1fr_20rem] lg:gap-20 lg:py-24">
        <article className="max-w-3xl space-y-6">
          {content.blocks.map((block, index) => (
            <Block key={index} block={block} />
          ))}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
            <p className="font-bold">{blog.share}</p>
            {mounted && <ShareLinks title={content.title} locale={locale} />}
          </div>
        </article>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          {sections.length > 0 && (
            <nav aria-label={blog.toc} className="hidden rounded-[1.5rem] border border-border bg-white p-6 lg:block">
              <p className="kicker text-brand-blue">{blog.toc}</p>
              <ol className="mt-4 space-y-1">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className={cn(
                        "flex gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition-colors",
                        active === section.id
                          ? "bg-(--tint-soft) text-brand-navy"
                          : "text-muted-foreground hover:text-brand-navy",
                      )}
                    >
                      <span className="mono-tag pt-0.5 text-(--tint-ink)">{String(index + 1).padStart(2, "0")}</span>
                      {section.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="on-dark relative overflow-hidden rounded-[1.5rem] bg-brand-navy p-6 text-white">
            <ServiceDial dark className="absolute -end-20 -bottom-24 w-44 opacity-15" />
            <p className="relative text-xl font-extrabold">{blog.ctaTitle}</p>
            <p className="relative mt-2 text-white/75">{blog.ctaBody}</p>
            <CtaLink to={pagePaths.contact} hash="intervention" arrow className="relative mt-5 w-full">
              {copy.nav.request}
            </CtaLink>
            <SiteLink
              to={topic.href}
              className="relative mt-4 flex items-center justify-center gap-2 text-sm font-bold text-white/80 hover:text-white"
            >
              {topic.label}
              <DirectionalArrow />
            </SiteLink>
          </div>
        </aside>
      </section>

      {others.length > 0 && (
        <section className="border-t border-border bg-white py-20 lg:py-24">
          <div className="wrap">
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="display display-lg">{blog.morePosts}</h2>
              <SiteLink to={pagePaths.blog} className="inline-flex items-center gap-2 font-bold text-brand-blue">
                {blog.all}
                <DirectionalArrow />
              </SiteLink>
            </Reveal>
            <Stagger as="ul" className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2">
              {others.map((other) => (
                <StaggerItem as="li" key={other.slug}>
                  <PostCard post={other} />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}
    </div>
  );
}
