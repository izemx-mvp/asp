import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { useEffect, type ReactNode } from "react";

import { PageTransition } from "@/components/motion/PageTransition";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ctaClass } from "@/components/site/Cta";
import { FloatingWhatsApp, MobileActionBar } from "@/components/site/QuickActions";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { StatusPage } from "@/components/site/StatusPage";
import { useCopy } from "@/i18n";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  const { copy } = useCopy();
  return <StatusPage code="404" {...copy.ui.notFound} />;
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const { copy } = useCopy();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main>
      <StatusPage
        title={copy.ui.error.title}
        body={copy.ui.error.body}
        action={
          <button
            type="button"
            className={ctaClass("primary")}
            onClick={() => {
              router.invalidate();
              reset();
            }}
          >
            {copy.ui.error.retry}
          </button>
        }
      />
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Fallbacks only: each content route sets its own head() through routeHead(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "All Services Pro | Service après-vente à Meknès" },
      {
        name: "description",
        content:
          "Installation, maintenance et réparation à Meknès et dans la région. Expertise terrain pour particuliers et marques depuis 20 ans.",
      },
      { name: "author", content: "All Services Pro SARL" },
      { property: "og:title", content: "All Services Pro | Service après-vente à Meknès" },
      {
        property: "og:description",
        content: "Votre marque. Votre client. Notre expertise terrain.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap",
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const { copy } = useCopy();
  return (
    <html lang={copy.lang} dir={copy.dir}>
      <head>
        <HeadContent />
        <noscript>
          {/* Scroll reveals start transparent; show everything when they can never run. */}
          <style>{`main [style*="opacity"] { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const { copy } = useCopy();

  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <SmoothScroll />
        <a
          href="#main"
          className="fixed start-4 top-3 z-60 -translate-y-24 rounded-full bg-brand-navy px-5 py-3 font-bold text-white focus:translate-y-0"
        >
          {copy.ui.skip}
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none lg:pt-9">
          <PageTransition rtl={copy.dir === "rtl"}>
            {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
            <Outlet />
          </PageTransition>
        </main>
        <SiteFooter />
        <FloatingWhatsApp />
        <MobileActionBar />
      </MotionConfig>
    </QueryClientProvider>
  );
}
