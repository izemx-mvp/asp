import { site } from "@/config/site";

import { socialIcons } from "./icons";

const networks = [
  { id: "facebook", name: "Facebook" },
  { id: "instagram", name: "Instagram" },
  { id: "linkedin", name: "LinkedIn" },
] as const;

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className="flex gap-2.5">
      {networks.map(({ id, name }) => {
        const Icon = socialIcons[id];
        return (
          <li key={id}>
            <a
              href={site.socials[id]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className={className}
            >
              <Icon aria-hidden="true" className="size-5" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
