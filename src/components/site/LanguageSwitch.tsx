import { Link, useLocation } from "@tanstack/react-router";
import type { ComponentProps, ComponentType } from "react";

import { localizePath, useLocale } from "@/i18n";
import { cn } from "@/lib/utils";

const RouterLink = Link as unknown as ComponentType<
  Omit<ComponentProps<"a">, "href"> & { to: string; search?: unknown; hash?: string }
>;

/** FR / ع toggle that keeps the visitor on the same page. */
export function LanguageSwitch({ className }: { className?: string }) {
  const locale = useLocale();
  const { pathname, search, hash } = useLocation();
  return (
    <div
      className={cn(
        "flex items-center rounded-full border border-brand-navy/15 bg-white p-1 text-sm font-bold",
        className,
      )}
    >
      {(["fr", "ar"] as const).map((target) => (
        <RouterLink
          key={target}
          to={localizePath(target, pathname)}
          search={search}
          hash={hash}
          lang={target}
          aria-label={target === "fr" ? "Français" : "العربية"}
          aria-current={target === locale ? "true" : undefined}
          className={cn(
            "grid h-8 min-w-9 place-items-center rounded-full px-2 transition-colors",
            target === locale ? "bg-brand-navy text-white" : "text-brand-navy hover:bg-secondary",
            target === "ar" && "font-[Cairo]",
          )}
        >
          {target === "fr" ? "FR" : "ع"}
        </RouterLink>
      ))}
    </div>
  );
}
