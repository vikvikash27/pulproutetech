export const PRODUCTS = [
  {
    slug: "routebot",
    name: "RouteBot",
    tagline: "WhatsApp automation for local businesses",
    pitch:
      "Capture leads, send quotes, and follow up on WhatsApp — without hiring a human to reply at 11pm.",
    features: [
      "Catalog, pricing & FAQ auto-replies",
      "Lead capture straight into Google Sheets",
      "Scheduled broadcasts to past customers",
    ],
    color: "from-emerald-500/20 to-emerald-500/0",
    icon: "bot",
  },
  {
    slug: "schoolflow",
    name: "SchoolFlow",
    tagline: "WhatsApp-native school ERP",
    pitch:
      "Parents get fee reminders, attendance and results on WhatsApp. No app download, no parent training.",
    features: [
      "Fee reminders with one-tap payment link",
      "Daily attendance pushed to parents",
      "Results & report cards on WhatsApp",
    ],
    color: "from-violet-500/20 to-violet-500/0",
    icon: "school",
  },
  {
    slug: "padhai",
    name: "PadhAI",
    tagline: "Study planner for NEET / JEE / UPSC aspirants",
    pitch:
      "A WhatsApp study coach that designs a weekly plan, sends daily nudges, and adjusts when life happens.",
    features: [
      "Adaptive weekly study plan",
      "Daily WhatsApp nudges & quizzes",
      "Mocks + revision-loops based on weak topics",
    ],
    color: "from-amber-500/20 to-amber-500/0",
    icon: "study",
  },
];

export const PRODUCT_BY_SLUG = Object.fromEntries(
  PRODUCTS.map((p) => [p.slug, p])
);
