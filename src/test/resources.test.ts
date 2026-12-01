import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { storefrontGuide } from "@/data/resources";

describe("Storefront guide article", () => {
  it("routes its public path to a page, not the 404 fallback", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(storefrontGuide.path).at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("points its canonical URL at itself on the public domain and its CTA at the contact section", () => {
    expect(storefrontGuide.url).toBe(`https://alexisbeamdesign.com${storefrontGuide.path}`);
    expect(storefrontGuide.cta).toEqual({ label: "Tell Me About Your Project", href: "/#contact" });
  });
});
