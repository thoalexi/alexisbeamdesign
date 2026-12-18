<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Portfolio projects, services, process steps, socials and form options live in `src/data/*` — edit content there, not in components (keeps the site easy to update).
- Contact inquiries are inserted via a server function (`src/lib/inquiry.functions.ts`) using the publishable key and an insert-only RLS policy; never expose read access to inquiries publicly.
- Calendly booking links render only via BookingLink + bookingUrl in src/data/site.ts (plain external link, no embed) — one place to change, no dead links, no third-party script.
- Service detail pages (/small-business-web-design, /website-redesign, /workflow-automation) share src/components/site/ServicePage.tsx; all copy lives in src/data/services.ts — keep it truthful (no prices, guarantees, turnaround, or testimonials).
- Acquisition attribution is captured and sanitized in src/lib/attribution.ts (allowlisted UTM tokens + bare landing path only, never full URLs/referrer); it flows to the inquiry alert email and Calendly links, never to the database.
- Homepage invitation copy lives in `src/data/site.ts`; the homepage has one combined contact section and an opening BookingLink so general inquiry and optional chat paths stay centralized.
- BookingLink renders a campaign-free destination initially and applies sanitized session attribution after hydration, keeping server and browser output consistent.
- Shared editorial typography lives in src/styles.css as reusable fixed-breakpoint utilities; use them for page, section, and supporting text hierarchy without viewport-scaled fonts.
- Visual personalities (src/data/themes.ts, ThemeProvider/ThemeSelector) are CSS-token overrides keyed by `html[data-theme]` in src/styles.css; content and behavior never depend on the theme, and Classic must equal the base tokens.

- Public inquiry validation lives in browser-safe `src/lib/inquiry-schema.ts`; stable service values map to approachable labels so historical data, attribution, and existing service URLs remain compatible.
- Inquiry analytics retain `cta_click`, `inquiry_start`, `generate_lead`, and `discovery_call_click`; new CTA labels and service-prefilled contact URLs are recognized, and only successful saves emit `generate_lead`.
- Service navigation destinations live in `src/data/site.ts` and render through ServiceNavigationLink in desktop, mobile, and footer menus, so all entry points stay aligned.
- All main-site Diagnosis prices, dates, and promotional references derive from websiteDiagnosis in src/data/site.ts, including AuditBanner's spoken label; fixed banner/header heights offset content, anchors, and the mobile menu to prevent overlap.
- Temporary seasonal homepage styling is gated by seasonalHomepageEnabled in src/data/seasonal.ts and CSS scoped to html[data-theme="classic"]; hide artwork by default and keep baseline layout utilities so stored themes render correctly before hydration and disabling the setting restores the original presentation.
- Resource articles are a small fixed set in `src/data/resources.ts`, each with its own route under `src/routes/resources.*` and a sitemap entry; move them out of code if they grow into a blog (server memory).
- Every resource page opens with the shared `src/components/site/ResourceHeader.tsx`; article and tool metadata vary through its props while breadcrumbs, typography, spacing and the Resources label stay consistent.
- The Website Health Check (`/resources/website-health-check`) keeps its copy in `healthCheck` in `src/data/resources.ts` and its section ids stable (`#how-it-works`, `#ab-demo`, `#assessment`, `#results`, …) — in-page links target them; email signup is deferred, with no placeholder or gate on the page.
- Self-assessments keep copy and settings in a config under `src/data/` (`website-health-check.ts`), scoring in pure `src/lib/assessment.ts`, saving in `src/lib/assessment-storage.ts`, window events in `src/lib/assessment-events.ts`, and config-driven UI in `src/components/assessment/` — so later resources reuse them; saved answers are read only after mount.
- Assessment answers live in `AssessmentProvider` (shared by the questionnaire and `AssessmentResults`); results render only in the browser from that state, the action plan comes from pure `buildActionPlan`, and the print report is the `html:has(.print-report)` block in `src/styles.css` — so results stay out of the page source and other pages print normally.
- Resource-page analytics are wired in `src/lib/resource-analytics.ts`, which maps the assessment window events to GA4 events through `track` with only the resource and section ids — so answers, scores and personal data never reach analytics.
- Marketing and analytics tags initialize only on non-preview hosts via `src/lib/analytics-env.ts`; preview and local development stay silent unless the localStorage debug key is set.
- Resource navigation groups live in `resourceNavigationGroups` in `src/data/site.ts`; desktop and mobile menus use the groups, the footer uses flattened `resourcesNavigation`, and `ResourceNavigationLink` preserves CTA tracking attributes.
- The shared public `Footer` renders once after the root `Outlet`; public email/social URLs live in `socials` and render through `PublicContactLinks` in the contact area and footer.
