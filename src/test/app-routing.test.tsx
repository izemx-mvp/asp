import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { getCopy, localizePath, pagePaths } from "@/i18n";
import type { Locale, PageId } from "@/i18n/types";
import { routeHead } from "@/lib/route-head";
import { routeTree } from "@/routeTree.gen";

const pages = Object.keys(pagePaths) as PageId[];
const locales: Locale[] = ["fr", "ar"];

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

  for (const locale of locales) {
    for (const page of pages) {
      const path = localizePath(locale, pagePaths[page]);

      it(`matches a page for ${path} instead of falling back to not found`, () => {
        const routeId = router.matchRoutes(path).at(-1)?.routeId as string | undefined;
        expect(routeId).not.toBe(rootRouteId);
        expect(routeId?.replace(/(.)\/$/, "$1")).toBe(path);
      });

      it(`has its own title and description for ${path}`, () => {
        const { meta } = routeHead(locale, page);
        const { title, description } = getCopy(locale).seo[page];
        expect(meta).toContainEqual({ title: `${title} | All Services Pro` });
        expect(meta).toContainEqual({ name: "description", content: description });
      });
    }
  }

  it("falls back to the root for unknown addresses", () => {
    expect(router.matchRoutes("/ar/inconnu").at(-1)?.routeId).toBe(rootRouteId);
  });

  it("switches language without changing page", () => {
    expect(localizePath("ar", "/climatisation")).toBe("/ar/climatisation");
    expect(localizePath("fr", "/ar/climatisation")).toBe("/climatisation");
    expect(localizePath("ar", "/")).toBe("/ar");
    expect(localizePath("fr", "/ar")).toBe("/");
  });
});
