import type { Post } from "@/data/posts";
import { services } from "@/data/services";
import { pagePaths } from "@/i18n";
import type { SiteCopy } from "@/i18n/types";

/** Label, colour and related page of a post's topic. */
export function topicMeta(topic: Post["topic"], copy: SiteCopy) {
  if (topic === "sav") {
    return { label: copy.ui.blog.brands, tone: "tone-blue", href: pagePaths.partnership };
  }
  const service = services.find(({ id }) => id === topic);
  return {
    label: copy.serviceName(topic),
    tone: `tone-${service?.tone ?? "blue"}`,
    href: service?.href ?? pagePaths.services,
  };
}
