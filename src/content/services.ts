/** Short list for hero strip + “What we Offer” */
export type OfferItem = {
  title: string;
  body: string;
};

export const offers: OfferItem[] = [
  {
    title: "SaaS landing pages",
    body: "One sharp page: positioning, proof, pricing cues, and CTAs tuned for signups and demos, not just “pretty.”",
  },
  {
    title: "MVP websites",
    body: "Fast multi-page sites for early teams: clear story, trust, and conversion paths while you’re still proving the product.",
  },
  {
    title: "AI product launches",
    body: "Launch narrative + site structure for AI products: explain the outcome, reduce skepticism, and route visitors to “try” or “talk.”",
  },
];

/** Deeper “how we deliver” cards under Services */
export type ServicePillar = {
  title: string;
  body: string;
};

export const servicePillars: ServicePillar[] = [
  {
    title: "Conversion-led UX & copy",
    body: "Headlines, sections, and CTAs shaped around one funnel job so traffic turns into trials, calls, or signups.",
  },
  {
    title: "Production-ready builds",
    body: "Next.js/React sites that are fast, accessible, and easy to iterate: built like software, not a static brochure.",
  },
  {
    title: "AI / SaaS messaging",
    body: "Positioning that respects technical buyers: crisp claims, proof, and comparisons without hype.",
  },
  {
    title: "Launch support",
    body: "Landing experiments, launch checks, and tight feedback loops so you ship on a deadline (often 7-14 days for focused scopes).",
  },
];

/**
 * Broader agency services, shown under the core build offering.
 *
 * These exist so a founder who needs more than a site doesn't assume we can't
 * help and go brief a full-service agency instead. They are deliberately a
 * *second tier* in the page hierarchy: the website stays the lead offer, and
 * these read as extensions of it rather than six co-equal things we claim to
 * be great at.
 *
 * ⚠️ Every line here is a service someone can ask for on a call. Keep one only
 * if you can deliver it yourself or place it with someone you trust. A service
 * you can't staff is a lead you lose slowly, after wasting the call.
 */
export type Capability = {
  title: string;
  body: string;
};

export const capabilities: Capability[] = [
  {
    title: "Brand & visual identity",
    body: "Logo, type, colour, and the basic rules that keep it consistent. Enough identity to look credible at launch, without a six-week brand sprint you don’t need yet.",
  },
  {
    title: "Paid ads & performance",
    body: "Google, Meta, and LinkedIn campaigns pointed at landing pages we build and events we can actually read, so spend follows the conversion data instead of a hunch.",
  },
  {
    title: "SEO & content",
    body: "Technical SEO, page structure, and content shaped around what your buyers actually search, so traffic keeps arriving after the launch spike fades.",
  },
  {
    title: "Lifecycle & email",
    body: "Onboarding, activation, and nurture sequences that pick up where the signup ends. The part most teams skip, and where trials quietly die.",
  },
  {
    title: "Creative & social",
    body: "Launch assets, ad creative, and social kits built from the same system as the site, instead of looking like they came from somewhere else.",
  },
  {
    title: "Analytics & CRO",
    body: "Event tracking, funnel reporting, and A/B tests on the pages that matter. We instrument first, then settle design arguments with data.",
  },
];
