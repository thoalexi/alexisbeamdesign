import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { healthCheck, storefrontGuide } from "@/data/resources";

describe("Storefront guide article", () => {
  it("routes its public path to a page, not the 404 fallback", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(storefrontGuide.path).at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("points its canonical URL at itself on the public domain and its CTA at the contact section", () => {
    expect(storefrontGuide.url).toBe(`https://alexisbeamdesign.com${storefrontGuide.path}`);
    expect(storefrontGuide.cta).toEqual({ label: "Tell Me About Your Project", href: "/#contact" });
  });

  it("keeps the article's three outbound links, each on a phrase found once in its paragraph", () => {
    const links = storefrontGuide.sections.flatMap((section) =>
      section.blocks.flatMap((block) =>
        block.type === "paragraph" ? (block.links ?? []).map((link) => ({ ...link, paragraph: block.text })) : [],
      ),
    );
    expect(links.map((link) => [link.text, link.href])).toEqual([
      ["Stripe Payment Links can be enough", "https://docs.stripe.com/payment-links"],
      ["manage inventory", "https://help.shopify.com/en/manual/inventory-and-locations/"],
      ["orders, and fulfillment", "https://help.shopify.com/en/manual/orders"],
    ]);
    for (const link of links) expect(link.paragraph.split(link.text)).toHaveLength(2);
  });
});

describe("Website Health Check page", () => {
  it("routes its public path to a page, not the 404 fallback", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(healthCheck.path).at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("points its canonical URL at itself and its buttons at the assessment and the Website Diagnosis", () => {
    expect(healthCheck.url).toBe("https://alexisbeamdesign.com/resources/website-health-check");
    expect(healthCheck.hero.primary).toEqual({ label: "Start the Assessment", href: "#assessment" });
    expect(healthCheck.hero.secondary).toEqual({ label: "How it works", href: "#how-it-works" });
    expect(healthCheck.diagnosis.primary).toEqual({
      label: "Get My Website Diagnosis",
      href: "https://websiteaudit.alexisbeamdesign.com",
      cta: "website-diagnosis",
    });
  });

  it("lists the eleven supplied further-reading references", () => {
    const hrefs = healthCheck.furtherReading.groups.flatMap((group) => group.references.map((ref) => ref.href));
    expect(hrefs).toHaveLength(11);
    expect(new Set(hrefs).size).toBe(11);
  });
});
