import { describe, expect, it } from "vitest";

import { footerAnchorLinks, navLinks, resourceNavigationGroups, resourcesNavigation, websiteDiagnosis } from "@/data/site";
import { healthCheck, healthCheckPath, storefrontGuide } from "@/data/resources";
import { isPreviewOrDevHost, shouldSendAnalyticsEvents } from "@/lib/analytics-env";

describe("Resources navigation", () => {
  it("uses the simplified primary order and leaves FAQ in the footer", () => {
    expect(navLinks.map((l) => l.id)).toEqual(["services", "work", "about", "resources"]);
    expect(footerAnchorLinks.map((l) => l.id)).toContain("faq");
  });

  it("groups free tools, articles, and professional services", () => {
    expect(resourceNavigationGroups.map((group) => group.label)).toEqual([
      "FREE TOOLS",
      "GUIDES & ARTICLES",
      "PROFESSIONAL SERVICES",
    ]);
    expect(resourcesNavigation).toEqual([
      { label: "Website Health Check", note: "Free interactive self-assessment", entry: "health_check", to: "/resources/website-health-check" },
      { label: "Choosing a Small Business Storefront", note: "Shopify, Stripe or custom development", entry: "storefront_guide", to: "/resources/choosing-a-small-business-storefront" },
      { label: "Website Diagnosis", note: "Professional website review", entry: "website_diagnosis", url: websiteDiagnosis.url },
    ]);
  });

  it("links both articles locally and keeps the paid review on its own offer page", () => {
    expect(resourcesNavigation[0]?.to).toBe(healthCheckPath);
    expect(resourcesNavigation[1]?.to).toBe(storefrontGuide.path);
    expect(resourcesNavigation[2]?.url).toBe("https://websiteaudit.alexisbeamdesign.com");
  });
});

describe("Footer", () => {
  it("never anchors to a Resources entry that has no in-page anchor", () => {
    expect(footerAnchorLinks.map((l) => l.id)).not.toContain("resources");
    expect(footerAnchorLinks.map((l) => l.id)).toEqual(["services", "work", "about", "faq"]);
  });
});

describe("Homepage health check section", () => {
  it("uses the approved copy word for word", () => {
    expect(healthCheck.homepagePromo).toEqual({
      eyebrow: "Free interactive resource",
      heading: "How healthy is your website?",
      body: "Find out where your website is working well, where it creates friction, and what might be standing between your visitors and their next step.",
      meta: "15 questions · No email required · Personalized recommendations",
      cta: "Take the free health check",
    });
  });
});

describe("Service page contextual link", () => {
  it("appears on the Website Design page with the approved wording", () => {
    expect(healthCheck.servicePagePrompt.slug).toBe("small-business-web-design");
    expect(healthCheck.servicePagePrompt.linkLabel).toBe("Take the free health check");
  });
});

describe("Analytics environment gate", () => {
  it("suppresses events from the Lovable preview subdomain and local development", () => {
    expect(isPreviewOrDevHost("id-preview--8af7a2c3-39a9-492d-a80e-dc78e1b74674.lovable.app")).toBe(true);
    expect(isPreviewOrDevHost("localhost")).toBe(true);
    expect(isPreviewOrDevHost("127.0.0.1")).toBe(true);
    expect(shouldSendAnalyticsEvents("id-preview--abc.lovable.app", false)).toBe(false);
    expect(shouldSendAnalyticsEvents("localhost", false)).toBe(false);
  });

  it("sends events from the production domain, and from anywhere when debug is on", () => {
    expect(isPreviewOrDevHost("alexisbeamdesign.com")).toBe(false);
    expect(isPreviewOrDevHost("www.alexisbeamdesign.com")).toBe(false);
    expect(shouldSendAnalyticsEvents("alexisbeamdesign.com", false)).toBe(true);
    expect(shouldSendAnalyticsEvents("localhost", true)).toBe(true);
  });
});
