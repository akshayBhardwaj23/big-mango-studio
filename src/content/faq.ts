export type FaqItem = {
  q: string;
  a: string;
};

/** Ordered by how early the objection usually comes up in a sales conversation. */
export const faqItems: FaqItem[] = [
  {
    q: "Are you a design agency?",
    a: "We’re a conversion-focused studio for SaaS & AI. Design matters, but the north star is trials, demos, and qualified leads. Our builds carry engineering-quality judgment end to end.",
  },
  {
    q: "How fast can we ship?",
    a: "Many focused scopes land in ~7-14 days depending on assets and integrations. If timing is tight, share your deadline in the first message. We’ll only commit if it’s realistic.",
  },
  {
    q: "What do you need from me to start?",
    a: "Your product, who it’s for, and what a win looks like. Existing brand assets and any analytics you already have help, but we can work from a demo and a conversation. We write the copy; you review it.",
  },
  {
    q: "What if I don’t like the direction?",
    a: "You see structure and copy before we build anything visual, which is where most misalignment actually happens. Revisions are built into every scope, and we’d rather redo a section early than hand over something you won’t use.",
  },
  {
    q: "Who owns the code and the site?",
    a: "You do, completely. It ships to your repo and your hosting, built on Next.js and React with no proprietary lock-in. You can take it to any developer afterwards.",
  },
  {
    q: "Why not just use Framer or Webflow?",
    a: "They’re good tools, and for some scopes we’ll tell you to use them. But if your site needs to share components with your product, handle real auth or data, or scale past marketing pages, a code build stops being the expensive option and starts being the cheap one.",
  },
  {
    q: "Do you only build websites?",
    a: "No. The website is usually the first job because that’s where traffic turns into signups, but we also cover brand and visual identity, paid ads, SEO and content, lifecycle email, and the analytics underneath them. If you need the site and the channels feeding it, you can scope both with us instead of briefing two agencies.",
  },
  // ⚠️ The 30-day fix window is a promise to customers. Keep it only if you'll honour it.
  {
    q: "What happens after launch?",
    a: "You get a site you can edit, a short handover on how it’s put together, and 30 days where anything broken from our build gets fixed. From there it’s your call: stop at launch with a site you fully own, or keep us on and we keep improving it as you learn what converts. If you stop and want changes later, that’s fine too — we scope it then as its own piece of work.",
  },
];
