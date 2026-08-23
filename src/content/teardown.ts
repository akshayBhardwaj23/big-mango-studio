/**
 * Free teardown: the low-commitment entry point.
 *
 * Purpose is to demonstrate judgment rather than claim it, and to open a
 * conversation with founders who aren't ready to spend yet. Every teardown
 * recorded is also reusable as content and a natural place to ask for a quote.
 */

export const teardown = {
  eyebrow: "Free, no pitch",
  title: "Send us your site. We'll show you where signups leak.",
  body: "A 5-minute video walking your page the way a first-time visitor sees it: what's unclear, what's missing before someone acts, and the two or three changes we'd make first. You keep it either way, whether or not you ever hire us.",
  ctaLabel: "Get a free teardown",
  mailSubject: "Big Mango Studio: Free teardown request",
  /** Only asks for what's needed to actually record something useful. */
  mailBody: [
    "Hi Akshay,",
    "",
    "Site URL:",
    "What the product does (one line):",
    "Who you're selling to:",
    "The one action you want visitors to take:",
    "",
    "Thanks,",
  ].join("\n"),
  /** Sets expectations so the offer doesn't read as too good to be true. */
  terms: [
    "No cost and no obligation",
    "Usually back within 2 working days",
    "Live SaaS, AI, or ecommerce sites only",
  ],
} as const;
