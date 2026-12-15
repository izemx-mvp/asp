import logo from "@/assets/asp-logo.png";
import { site } from "@/config/site";
import { useCopy } from "@/i18n";
import { cn } from "@/lib/utils";

import { SiteLink } from "./SiteLink";

export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  const { copy } = useCopy();
  return (
    <SiteLink
      to="/"
      className="inline-block shrink-0 rounded-lg"
      aria-label={`All Services Pro, ${copy.nav.home}`}
      {...(onClick ? { onClick } : {})}
    >
      <img
        src={logo}
        alt={site.name}
        width={496}
        height={240}
        className={cn("h-11 w-auto", className)}
      />
    </SiteLink>
  );
}
