/**
 * Website Health Check assessment: sections, questions, score ranges and labels.
 * Copy is supplied by Alexis: keep it word for word. Components and scoring read from here.
 */
import type { AssessmentConfig } from "@/lib/assessment";

export const websiteHealthCheck: AssessmentConfig = {
  id: "website_health_check",
  storageVersion: 1,
  answerOptions: [
    { value: "yes", label: "Yes" },
    { value: "no", label: "No" },
    { value: "not_sure", label: "Not sure" },
  ],
  sections: [
    {
      id: "first-impressions",
      number: 1,
      title: "First impressions",
      principle: "Cognitive load and attention",
      intro: "People shouldn’t have to work to understand what your business does. When a website requires too much interpretation, it becomes harder for visitors to determine whether the business is relevant to them.",
    },
    {
      id: "navigation",
      number: 2,
      title: "Navigation",
      principle: "Mental models and familiarity",
      intro: "You know your website because you’re familiar with it. Your customers don’t have that advantage. What feels intuitive to you may not feel intuitive to someone encountering your business for the first time.",
    },
    {
      id: "mobile-experience",
      number: 3,
      title: "Mobile experience",
      principle: "Interaction effort",
      intro: "A website can look beautiful on a desktop and be frustrating to use on a phone. Small text, difficult buttons, and awkward layouts create unnecessary effort that can interfere with someone’s intended task.",
      note: "Pick up your phone for these two. Test them on the actual device, not a resized desktop window.",
    },
    {
      id: "trust",
      number: 4,
      title: "Trust",
      principle: "Uncertainty and perceived credibility",
      intro: "Before someone becomes a customer, they need enough information to feel comfortable making a decision. Missing information, outdated content, and unsupported claims can introduce uncertainty.",
    },
    {
      id: "functionality",
      number: 5,
      title: "Functionality",
      principle: "Goal-directed behavior",
      intro: "When someone encounters a broken button, form, or checkout process, they may have no practical way to complete what they came to do. A visually appealing website cannot compensate for functionality that doesn’t work.",
    },
    {
      id: "findability",
      number: 6,
      title: "Findability",
      principle: "Findability of information",
      intro: "Even a well-designed website has limited value if the people looking for your business cannot find it. These questions provide a basic visibility check, rather than a comprehensive SEO analysis.",
      note: "Search results vary by location, competition, timing and other factors. A single search is a quick check, not a measure of your overall search performance. Use a private or incognito window.",
    },
    {
      id: "conversion",
      number: 7,
      title: "Conversion",
      principle: "Decision effort and interaction cost",
      intro: "Every unnecessary decision, confusing instruction, or form field introduces additional effort. The goal isn’t always to have the fewest possible steps. It’s to make every step meaningful and easy to understand.",
    },
  ],
  questions: [
    {
      id: "q1",
      sectionId: "first-impressions",
      text: "Show your homepage to someone unfamiliar with your business for about five seconds, then hide it. Can they explain what your business offers?",
      note: "If you can’t do this test right now, choose Not sure.",
    },
    { id: "q2", sectionId: "first-impressions", text: "Is it immediately clear who your business serves, whether that’s a type of customer, geographic location, or both?" },
    { id: "q3", sectionId: "first-impressions", text: "Is there an obvious next step on your homepage, such as calling, booking, requesting a quote, or shopping?" },
    { id: "q4", sectionId: "navigation", text: "Can visitors easily locate your services and contact information from anywhere on your website?" },
    {
      id: "q5",
      sectionId: "navigation",
      text: "Can visitors understand your pricing, starting prices, or how your pricing process works without unnecessary uncertainty?",
      note: "You don’t need to publish fixed prices. A starting price, a typical range or a clear explanation of how quotes work all count.",
    },
    { id: "q6", sectionId: "mobile-experience", text: "On your phone, can you read and use your website without pinching, zooming, or scrolling horizontally?" },
    { id: "q7", sectionId: "mobile-experience", text: "Can you comfortably use the navigation menu, primary buttons, forms, and relevant contact options without accidental taps or frustration?", critical: true },
    { id: "q8", sectionId: "trust", text: "Does your website provide credible evidence of your work, such as genuine testimonials, reviews, project photographs, or examples?" },
    { id: "q9", sectionId: "trust", text: "Is your website’s information current and accurate, including relevant hours, services, prices, policies, and promotions?" },
    { id: "q10", sectionId: "functionality", text: "Test your website’s important buttons, navigation links, and primary calls to action now. Do they lead where they’re supposed to?", critical: true },
    {
      id: "q11",
      sectionId: "functionality",
      text: "Complete a test of your primary customer action, such as submitting an inquiry, making a booking, or completing a test purchase. Does the process work from beginning to end, including any expected confirmation or notification?",
      note: "Avoid creating real charges or appointments. Use test or sandbox modes where available, and cancel anything you create.",
      critical: true,
    },
    { id: "q12", sectionId: "findability", text: "When you search for your exact business name, can you find your website among the prominent search results?" },
    { id: "q13", sectionId: "findability", text: "When you search for a product or service you offer using the words your ideal customer might use, can you find your business? Include a location if you primarily serve local customers." },
    { id: "q14", sectionId: "conversion", text: "Can a visitor who is ready to contact, book, or purchase from your business complete that action without unnecessary steps or confusion?" },
    {
      id: "q15",
      sectionId: "conversion",
      text: "Do your forms and other customer intake processes ask only for information that’s genuinely necessary at that stage?",
      note: "If your website doesn’t use forms, think about whatever process customers use instead to inquire or buy.",
    },
  ],
  /** Descriptive thresholds, not validated measures. */
  ranges: [
    { min: 13, max: 15, label: "Strong foundation", text: "You’ve confirmed that most of the areas covered by this assessment are working. Review any remaining issues or uncertainties." },
    { min: 10, max: 12, label: "Opportunities for improvement", text: "Several areas deserve additional attention. Start with problems that directly interfere with customers completing their intended actions." },
    { min: 6, max: 9, label: "Multiple potential friction points", text: "Your responses suggest several areas where customers may encounter unnecessary effort, uncertainty, or practical difficulty." },
    { min: 0, max: 5, label: "Worth a closer evaluation", text: "Many of the fundamentals covered by this assessment have not been confirmed. A structured review could help identify where your attention is best spent." },
  ],
  recommendations: {},
  /** Interface labels; `{name}` markers are filled in by the components. */
  ui: {
    heading: "Assessment",
    progress: "{answered} of {total} answered",
    progressLabel: "Assessment progress",
    sectionComplete: "{title} complete.",
    submit: "See my results",
    incompleteOne: "Question {numbers} still needs an answer",
    incompleteMany: "Questions {numbers} still need an answer",
    goToQuestion: "Go to question {number}",
    resultsPlaceholder: "Results coming in Round 3",
    resultsScore: "Score: {score} of {total}",
  },
};
