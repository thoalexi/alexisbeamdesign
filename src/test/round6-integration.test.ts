import { describe, expect, it } from "vitest";

import { footerAnchorLinks, navLinks, resourcesNavigation, websiteDiagnosis } from "@/data/site";
import { healthCheck, healthCheckPath } from "@/data/resources";
import { isPreviewOrDevHost, shouldSendAnalyticsEvents } from "@/lib/analytics-env";

describe("Resources navigation", () => {
  it("adds Resources to the main navigation between Services and Work", () => {
    expect(navLinks.map((l) => l.id)).toEqual(["services", "resources", "work", "about", "faq"]);
  });

  it("offers the free self-assessment and the $125 professional review as distinct items", () => {
    expect(resourcesNavigation).toEqual([
      { label: "Website Health Check", note: "Free self-assessment · 15 questions", to: "/resources/website-health-check" },
      { label: "Website Diagnosis", note: "$125 professional review", url: websiteDiagnosis.url },
    ]);
  });

  it("keeps the free assessment on this site and the paid review on its own offer page", () => {
    expect(resourcesNavigation[0]?.to).toBe(healthCheckPath);
    expect(resourcesNavigation[1]?.url).toBe("https://websiteaudit.alexisbeamdesign.com");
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
  it("appears on the Website Design & Development page with the approved wording", () => {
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
