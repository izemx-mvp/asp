import { Link } from "@tanstack/react-router";
import type { ComponentProps, ComponentType } from "react";

import { localizePath, useLocale } from "@/i18n";

interface Props extends Omit<ComponentProps<"a">, "href"> {
  /** Locale-free path, such as /contact. */
  to: string;
  hash?: string;
  search?: Record<string, string>;
}

// Paths are assembled from the locale at runtime, so they can't satisfy the typed route union.
const RouterLink = Link as unknown as ComponentType<Props & { preload?: "intent" }>;

/** Internal link that stays in the current language. */
export function SiteLink({ to, ...props }: Props) {
  const locale = useLocale();
  return <RouterLink preload="intent" to={localizePath(locale, to)} {...props} />;
}
