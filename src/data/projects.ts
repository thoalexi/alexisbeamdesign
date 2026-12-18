import nonsenseShot from "@/assets/nonsensesupply.jpg";
import picklightlyShot from "@/assets/picklightly.jpg";
import projectbidsShot from "@/assets/projectbids.jpg";
import medicareShot from "@/assets/medicarechoice.jpg";

export type Project = {
  slug: string;
  name: string;
  category: string;
  purpose: string;
  approach: string;
  highlights: string[];
  /** Live URL. Leave null until a real link exists — no button is rendered. */
  url: string | null;
  cta: string;
  /** Screenshot of the real site. Leave null to show a "screenshot coming" placeholder. */
  image: string | null;
  imageAlt: string;
  inDevelopment?: boolean;
};

export const projects: Project[] = [
  {
    slug: "nonsense-supply-co",
    name: "Nonsense Supply Co.",
    category: "E-Commerce / Brand Experience",
    purpose: "Help shoppers discover custom gifts, paper goods, and party items by occasion, then personalize their choices.",
    approach: "A bold, playful storefront pairs occasion-based browsing with product customization, a cart, and a launch countdown.",
    highlights: [
      "Occasion-based product browsing",
      "Product customization and cart",
      "Brand-led shopping experience",
      "Launch countdown and email signup",
    ],
    url: "https://nonsensesupply.com/",
    cta: "Explore Nonsense Supply Co.",
    image: nonsenseShot,
    imageAlt: "Nonsense Supply Co. homepage with the headline “Good things take time. Nonsense takes until January 4.”",
  },
  {
    slug: "picklightly",
    name: "picklightly",
    category: "Interactive Web Application / Consumer Experience",
    purpose: "Help people who feel stuck between choices work through decisions with more clarity and less overwhelm.",
    approach: "A guided decision toolkit combines interactive prompts with a simple, approachable interface and clear next steps.",
    highlights: [
      "Interactive decision tools",
      "Guided decision-making",
      "Clear, approachable content",
      "Thoughtful user experience",
    ],
    url: "https://picklightly-decision-guide.lovable.app/",
    cta: "Explore picklightly",
    image: picklightlyShot,
    imageAlt: "Picklightly homepage with the headline “You’ve thought about it enough.” and the Decision Router tool",
  },
  {
    slug: "projectbids",
    name: "ProjectBids",
    category: "Marketplace / Web Application",
    purpose: "Explore a simpler way for customers to describe a project, receive bids, and connect with local service providers.",
    approach: "A two-sided marketplace brings customer requests and provider responses into one clear, connected workflow.",
    highlights: [
      "Customer project submissions",
      "Provider bidding experience",
      "Customer and provider workflows",
      "Marketplace design and development",
    ],
    url: "https://projectbids.app/",
    cta: "Explore ProjectBids",
    image: projectbidsShot,
    imageAlt: "ProjectBids homepage with the headline “Post it once. Local Atlanta pros compete for your business.”",
  },
  {
    slug: "medicare-comparison",
    name: "Medicare Comparison Tool",
    category: "Information Platform / Consumer Experience",
    purpose: "Make Medicare options easier to understand for people facing an important and often confusing decision.",
    approach: "A plain-language comparison experience organizes complex information into clear guidance and accessible next steps.",
    highlights: [
      "Plain-language plan information",
      "Guided plan comparison",
      "Accessible content structure",
      "Consumer-focused experience",
    ],
    url: "https://plainplanguide.com/",
    cta: "Explore PlainPlanGuide",
    image: medicareShot,
    imageAlt: "PlainPlanGuide homepage — a plain-language Medicare plan guide",
  },
];
