/**
 * Resource articles. A small, fixed set of pages kept in code; if this grows into
 * a regular blog, move the articles out of the code and load them one at a time.
 * Copy is supplied by Alexis: keep it verbatim.
 */

import { websiteDiagnosis } from "@/data/site";

/** A phrase inside a paragraph's text that links out; `text` must appear in the paragraph exactly once. */
export type ArticleLink = { text: string; href: string };

export type ArticleBlock =
  | { type: "paragraph"; text: string; links?: ArticleLink[] }
  | { type: "options"; items: { term: string; text: string }[] };

export type ArticleSection = { heading: string; blocks: ArticleBlock[] };

export const storefrontGuide = {
  path: "/resources/choosing-a-small-business-storefront",
  url: "https://alexisbeamdesign.com/resources/choosing-a-small-business-storefront",
  metaTitle: "Shopify vs. Stripe Checkout vs. a Custom Storefront",
  metaDescription:
    "Compare Shopify, Stripe Checkout, and a custom storefront for your small business. Choose based on how you handle inventory, shipping, and orders.",
  title: "Shopify, Stripe Checkout, or a Custom Storefront?",
  subtitle: "A practical guide for small businesses ready to sell online",
  byline: "BY ALEXIS BEAM | NOVEMBER 30, 2026",
  intro: [
    "If you make six products and ship orders from your kitchen table, you probably don’t need the same online store as a business with 200 products and three people packing orders. Both need to take payments. What happens after someone pays is where the decision gets interesting.",
    "I’m a web designer based in Atlanta, and I work with small businesses across the U.S. The first question I’d ask is: What happens after someone clicks Buy? Who checks stock, packs the order, prints the label, and handles a return? The right setup makes that day easier.",
  ],
  sections: [
    {
      heading: "Choose based on the work you need to do",
      blocks: [
        {
          type: "options",
          items: [
            { term: "Stripe Payment Links or Checkout", text: "Best when you have a small, stable product lineup and can comfortably handle stock and fulfillment yourself." },
            { term: "Shopify", text: "Best when you need a catalog, inventory, orders, and shipping in one place you can manage yourself." },
            { term: "Custom storefront", text: "Best when a specific buying or fulfillment process doesn’t fit a standard store or its apps." },
          ],
        },
      ],
    },
    {
      heading: "Start with Stripe when selling is simple",
      blocks: [
        { type: "paragraph", text: "Imagine you sell a few kinds of body butter and lip balm. Customers need to see photos, choose a product, and pay. You’re fine keeping stock counts yourself and packing orders as they come in. A simple website with product pages and Stripe Payment Links can be enough to start. The buttons send buyers to a Stripe-hosted payment page. Payment Links can also collect a shipping address and offer shipping rates you configure.", links: [{ text: "Stripe Payment Links can be enough", href: "https://docs.stripe.com/payment-links" }] },
        { type: "paragraph", text: "The catch is that the payment page doesn’t give you a complete store back office. Before choosing this route, decide how customers will buy several items together, how you’ll avoid overselling, and where you’ll keep track of what’s shipped. If your answers involve three spreadsheets and a lot of remembering, start with Shopify." },
      ],
    },
    {
      heading: "Choose Shopify when running the store takes real time",
      blocks: [
        { type: "paragraph", text: "If you sell a scrub in several scents and sizes, need to know which versions are in stock, and want one place to see what’s paid and what still needs to ship, I’d start with Shopify. Its admin gives you tools to manage inventory, orders, and fulfillment. You can still have a site that feels like your brand.", links: [{ text: "manage inventory", href: "https://help.shopify.com/en/manual/inventory-and-locations/" }, { text: "orders, and fulfillment", href: "https://help.shopify.com/en/manual/orders" }] },
        { type: "paragraph", text: "Budget for the subscription and any apps you actually need. Compare that with the time you’d spend managing stock, refunds, and shipping manually. A slightly simpler website that you can run yourself is often the better buy." },
      ],
    },
    {
      heading: "Build custom when you can name what needs to work differently",
      blocks: [
        { type: "paragraph", text: "Say customers build their own gift box, certain items can only be picked up locally, and what they choose determines which rush dates they can book. If a standard storefront and a reasonable app setup can’t handle that flow, a custom build starts to make sense. You can still use Stripe for payment while your site handles product rules, availability, and order details." },
        { type: "paragraph", text: "Custom also means someone has to build, test, and maintain those rules. Before committing, write down the one process that needs to work differently and what it costs you today. If it’s mostly a visual issue, start with design or a theme. If it’s a rule you check on every order, that’s a stronger case for custom work." },
      ],
    },
    {
      heading: "Try this before you pick a platform",
      blocks: [
        { type: "paragraph", text: "Walk through one ordinary order and one awkward one: someone buys two products, one is out of stock, and they want the other shipped. Where would you see that? What would the customer see? Who fixes it? You’ll learn more from those two orders than from a list of features." },
      ],
    },
  ] satisfies ArticleSection[],
  closing:
    "Starting a store or rethinking the one you have? Tell me what you sell, how you ship or hand off orders, and what you’d rather stop doing by hand. I’ll help you figure out what’s worth building now.",
  cta: { label: "Tell Me About Your Project", href: "/#contact" },
  /** Contextual link shown on the Website Design service page. */
  servicePagePrompt: {
    slug: "small-business-web-design",
    lead: "Not sure which storefront you need?",
    linkLabel: "Compare Shopify, Stripe Checkout, and a custom build.",
  },
} as const;

/**
 * Website Health Check (round 1 of 4: page structure and static copy).
 * Copy is supplied by Alexis: keep it word for word. Email signup is deferred: the page has no signup, placeholder or gate;
 * section ids are stable so those rounds and in-page links can target them.
 */
export type ReadingReference = { title: string; href: string; authors: string; journal?: string; detail?: string };
export type ReadingGroup = { topic: string; references: ReadingReference[] };

const furtherReadingGroups: ReadingGroup[] = [
  {
    topic: "Cognitive load",
    references: [
      { title: "Minimize Cognitive Load to Maximize Usability", href: "https://www.nngroup.com/articles/minimize-cognitive-load/", authors: "Kathryn Whitenton", detail: "Nielsen Norman Group, 2013" },
      { title: "Cognitive Load During Problem Solving: Effects on Learning", href: "https://doi.org/10.1207/s15516709cog1202_4", authors: "John Sweller", journal: "Cognitive Science", detail: "12(2), 257–285, 1988" },
    ],
  },
  {
    topic: "Recognition versus recall",
    references: [
      { title: "Memory Recognition and Recall in User Interfaces", href: "https://www.nngroup.com/articles/recognition-and-recall/", authors: "Raluca Budiu", detail: "Nielsen Norman Group, 2024" },
    ],
  },
  {
    topic: "Mental models and familiarity",
    references: [
      { title: "Mental Models", href: "https://www.nngroup.com/articles/mental-models/", authors: "Megan Chan", detail: "Nielsen Norman Group, 2024" },
    ],
  },
  {
    topic: "Visual hierarchy and first impressions",
    references: [
      { title: "Visual Hierarchy in UX: Definition", href: "https://www.nngroup.com/articles/visual-hierarchy-ux-definition/", authors: "Kelley Gordon", detail: "Nielsen Norman Group, 2021" },
      { title: "Attention web designers: You have 50 milliseconds to make a good first impression!", href: "https://doi.org/10.1080/01449290500330448", authors: "Gitte Lindgaard, Gary Fernandes, Cathy Dudek and J. Brown", journal: "Behaviour & Information Technology", detail: "25(2), 115–126, 2006" },
    ],
  },
  {
    topic: "Usability heuristics",
    references: [
      { title: "10 Usability Heuristics for User Interface Design", href: "https://www.nngroup.com/articles/ten-usability-heuristics/", authors: "Jakob Nielsen", detail: "Nielsen Norman Group, 1994 (updated 2024)" },
    ],
  },
  {
    topic: "Interaction cost",
    references: [
      { title: "Interaction Cost", href: "https://www.nngroup.com/articles/interaction-cost-definition/", authors: "Raluca Budiu", detail: "Nielsen Norman Group, 2013" },
    ],
  },
  {
    topic: "Credibility",
    references: [
      { title: "How Do Users Evaluate the Credibility of Web Sites? A Study with Over 2,500 Participants", href: "https://doi.org/10.1145/997078.997097", authors: "B.J. Fogg, Cathy Soohoo, David Danielson, Leslie Marable, Julianne Stanford and Ellen Tauber", journal: "Proceedings of DUX 2003" },
    ],
  },
  {
    topic: "Accessibility",
    references: [
      { title: "Web Content Accessibility Guidelines (WCAG) 2.2", href: "https://www.w3.org/TR/WCAG22/", authors: "W3C", detail: "W3C Recommendation" },
      { title: "Understanding Success Criterion 2.5.8: Target Size (Minimum)", href: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html", authors: "W3C Web Accessibility Initiative" },
    ],
  },
];

export const healthCheckPath = "/resources/website-health-check" as const;

export const healthCheck = {
  path: healthCheckPath,
  url: "https://alexisbeamdesign.com/resources/website-health-check",
  metaTitle: "Is Your Website Costing You Customers? | Free Website Health Check",
  metaDescription:
    "Evaluate your small business website with a free, interactive 15-question assessment informed by cognitive psychology and user experience. Identify potential friction points and discover what to improve.",
  /** Compact editorial band on the homepage, between Services and Work. */
  homepagePromo: {
    eyebrow: "Free interactive resource",
    heading: "How healthy is your website?",
    body: "Find out where your website is working well, where it creates friction, and what might be standing between your visitors and their next step.",
    meta: "15 questions · No email required · Personalized recommendations",
    cta: "Take the free health check",
  },
  /** Contextual link shown on the Website Design service page. */
  servicePagePrompt: {
    slug: "small-business-web-design",
    lead: "Want a clearer picture of your current site before you decide?",
    linkLabel: "Take the free health check",
  },
  breadcrumb: ["Home", "Resources", "Website Health Check"],
  hero: {
    title: "Is Your Website Costing You Customers?",
    subtitle:
      "A 15-question website health check informed by cognitive psychology, user experience, and how people actually interact with technology.",
    meta: ["15 questions", "15–20 minute assessment", "Free interactive resource", "No technical knowledge required", "Written by Alexis Beam, PhD"],
    primary: { label: "Start the Assessment", href: "#assessment" },
    secondary: { label: "How it works", href: "#how-it-works" },
  },
  introduction: [
    "You have a website. But is it actually helping your business, or is it quietly making things harder for the people you’re trying to reach?",
    "When you’ve spent enough time looking at your own website, you stop experiencing it the way a new customer does. You already know where everything is, what your business offers, and what someone is supposed to do next.",
    "Your customers don’t have that advantage.",
    "My background is in cognitive psychology — specifically, understanding how people process information, direct their attention, and interact with the world around them. It’s a perspective I bring to every website and digital experience I build.",
    "This assessment is designed to help you temporarily set aside what you already know about your business and experience your website through a customer’s eyes.",
    "You don’t need to know how to code, interpret analytics, or understand technical terminology. You just need your website, your phone, and about 15 to 20 minutes.",
  ],
  friction: {
    heading: "Your website shouldn’t make people work harder than they need to.",
    lead: [
      "Digital friction is the unnecessary mental effort, uncertainty or practical difficulty someone experiences when using technology.",
      "It’s rarely dramatic. Usually it’s small: a headline that takes a moment to decode, a menu that hides what you need, a form that asks one question too many. Each moment may seem minor on its own, but together they make it harder for people to do what they came to do.",
      "When I evaluate a website, I look at five dimensions of friction.",
    ],
    dimensions: [
      { name: "Cognitive friction", text: "How much mental effort does someone need to understand your website, your business, and what you’re offering?" },
      { name: "Navigational friction", text: "How easily can someone find the information they need without having to search, backtrack, or guess?" },
      { name: "Trust friction", text: "What unanswered questions or uncertainties might prevent someone from feeling comfortable choosing your business?" },
      { name: "Interaction friction", text: "Do technical issues, confusing forms, inaccessible elements, or unnecessary steps make it difficult to take action?" },
      { name: "Operational friction", text: "What happens behind the scenes when someone contacts, books with, or purchases from your business?" },
    ],
    closing: [
      "These five dimensions are how Alexis Beam Design approaches digital experiences. They draw on well-established ideas from cognitive psychology and usability research, including cognitive load, mental models, recognition versus recall and interaction cost. The framework itself is a practical way of organizing an evaluation. It is not a scientifically validated measurement instrument.",
      "The assessment below translates these ideas into seven practical areas you can check on your own website. Most of it focuses on what a customer experiences on the screen. Operational friction is harder to see from the outside, but question 11 checks whether your main inquiry, booking or purchase process actually works from start to finish.",
    ],
  },
  /** Both previews share the company, fonts, colors and layout; only the content differs. */
  demo: {
    heading: "Both websites offer the same service. Which one makes your life easier?",
    company: "Sample Roofing Co.",
    caption: "Fictional example for illustration.",
    prompt: "Imagine you have a leaking roof. Which website makes it easier to understand what to do next?",
    experiences: [
      {
        id: "a",
        label: "Experience A",
        headline: "Excellence. Quality. Commitment.",
        supporting: "Comprehensive solutions for your residential needs.",
        buttons: ["Learn More", "Our Story", "Explore Services"],
      },
      {
        id: "b",
        label: "Experience B",
        headline: "Leaking roof? We can help.",
        supporting: "Roof repairs for Atlanta homeowners. Same-day appointments available.",
        buttons: ["Request a Roof Repair"],
        credibility: "Licensed · Insured · Locally owned",
      },
    ],
    explanation: [
      "The difference isn’t necessarily how attractive these websites are. It’s how much work you’re being asked to do.",
      "Experience A requires you to interpret vague information and decide which of several paths might lead to what you need. Experience B immediately establishes relevance and provides a clear next step.",
      "This is an example of cognitive friction. When people have to expend unnecessary mental effort to understand an interface, it can make completing their intended task more difficult.",
    ],
  },
  before: {
    heading: "Before you begin",
    steps: [
      "Open your website in another browser tab.",
      "Have your phone available for the mobile questions.",
      "Ask someone unfamiliar with your business for help with the first question, if possible.",
      "Use a private or incognito browser window for the search-related questions. This can reduce some personalization but does not eliminate geographic or contextual influences.",
      "Answer based on what you can actually verify, rather than what you assume is working.",
    ],
    answersHeading: "How to answer",
    answers: [
      { term: "Yes:", text: "I can confirm this is working." },
      { term: "No:", text: "I’ve identified a problem." },
      { term: "Not sure:", text: "I haven’t been able to verify this." },
    ],
    note: "Not sure isn’t a failing answer. It simply means you haven’t confirmed something yet, and that’s useful to know. Your results will treat confirmed problems and unverified areas differently.",
  },
  limitations: {
    heading: "What this assessment can — and can’t — tell you.",
    text: [
      "This assessment is designed to help you notice potential problems, not diagnose every aspect of your website.",
      "It does not independently measure website speed, security, accessibility compliance, search performance, conversion rates, or actual customer behavior.",
      "Your results are based on your own observations. A high score doesn’t guarantee that your website is performing well, and a low score doesn’t mean your website has failed.",
      "The score is a starting point for investigation, not a verdict.",
    ],
  },
  diagnosis: {
    heading: "Knowing something isn’t working and knowing why are two different things.",
    text: [
      `My ${websiteDiagnosis.currentPrice} Website Diagnosis is a human-reviewed evaluation of your website, informed by my background in cognitive psychology, user experience, and web development.`,
      "I’ll examine how people experience your website, identify potential technical and usability issues, and provide prioritized recommendations so you know what deserves your attention first.",
    ],
    receiveHeading: "What you’ll receive:",
    receive: [
      "A personalized review of up to three website pages and one customer journey.",
      "Desktop and mobile experience evaluation.",
      "Website performance, accessibility, and search visibility checks.",
      "Annotated screenshots.",
      "Prioritized, actionable recommendations.",
      "Plain-language explanations of what to fix and why it matters.",
    ],
    closing: [
      "No automated report dressed up as expert advice. No obligation to hire me for the fixes.",
      "Just a second set of eyes with the expertise to know what to look for.",
    ],
    facts: [
      { term: "Price:", text: websiteDiagnosis.currentPrice },
      { term: "Delivery:", text: "Within three business days of completed intake." },
    ],
    primary: { label: "Get My Website Diagnosis", href: websiteDiagnosis.url, cta: "website-diagnosis" },
    secondary: { label: "Learn more about Alexis Beam Design" },
    /** Printed on the results report, followed by the full address as plain text. */
    printLabel: "Website Diagnosis:",
  },
  author: {
    heading: "Written by Alexis Beam, PhD",
    text: [
      "Alexis is the founder of Alexis Beam Design. With a PhD in cognitive psychology and a background in research, data analysis, web development, and business operations, she approaches technology through an understanding of how people actually think, process information, and interact with digital experiences.",
      "Her work focuses on reducing unnecessary complexity for businesses and the people who use their technology.",
    ],
  },
  furtherReading: {
    heading: "Further reading",
    intro:
      "The ideas in this article draw on established research in cognitive psychology and usability. These sources are a good place to start. The five dimensions of friction and this assessment are Alexis Beam Design’s own practical approach, not findings from these works.",
    groups: furtherReadingGroups,
  },
};
