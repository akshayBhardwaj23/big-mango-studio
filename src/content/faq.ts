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
    a: "The website is the hub, and we often pair it with launch messaging, landing experiments, and analytics hooks so you can learn fast after go-live.",
  },
  {
    q: "What happens after launch?",
    a: "You get a site you can edit and a short handover on how it’s put together. If you want us to keep iterating on conversion after launch, we scope that separately rather than bundling a retainer you may not need.",
  },
];
