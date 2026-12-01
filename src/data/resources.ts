/**
 * Resource articles. A small, fixed set of pages kept in code; if this grows into
 * a regular blog, move the articles out of the code and load them one at a time.
 * Copy is supplied by Alexis: keep it verbatim.
 */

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
  eyebrow: "Resources",
  title: "Shopify, Stripe Checkout, or a Custom Storefront?",
  subtitle: "A practical guide for small businesses ready to sell online",
  byline: "By Alexis Beam | Alexis Beam Design",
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
  /** Contextual link shown on the Website Design & Development service page. */
  servicePagePrompt: {
    slug: "small-business-web-design",
    lead: "Not sure which storefront you need?",
    linkLabel: "Compare Shopify, Stripe Checkout, and a custom build.",
  },
} as const;
