import { getCopy } from "@/i18n";
import type { Locale } from "@/i18n/types";

export function LegalPage({ locale, kind }: { locale: Locale; kind: "legal" | "privacy" }) {
  const { legalPage } = getCopy(locale);
  const title = kind === "legal" ? legalPage.title : legalPage.privacyTitle;
  const body = kind === "legal" ? legalPage.body : legalPage.privacyBody;
  return (
    <article className="wrap min-h-[70vh] pt-32 pb-24 lg:pt-44">
      <h1 className="display display-xl">{title}</h1>
      <div className="rainbow-rule mt-8 h-[3px] w-28 rounded-full" />
      <div className="mt-10 max-w-[68ch] space-y-6 text-lg">
        {body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
