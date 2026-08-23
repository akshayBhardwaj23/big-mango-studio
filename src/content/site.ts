export const siteConfig = {
  name: "Big Mango Studio",
  /** Used for absolute URLs in metadata, sitemap, and OG. Set in production via NEXT_PUBLIC_SITE_URL */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://bigmangostudio.com",
  /** Public inbox for mailto CTAs. Override with NEXT_PUBLIC_SITE_EMAIL */
  email:
    process.env.NEXT_PUBLIC_SITE_EMAIL ?? "akshaybhardwaj96.ab@gmail.com",
  description:
    "We turn SaaS and AI products into websites that drive demos, trials, and revenue. Shipped fast (often 7-14 days) by a small studio team focused on conversion.",
  locale: "en_US",
} as const;

/**
 * Build a mailto: URL.
 *
 * Note: this deliberately does NOT use URLSearchParams. That encodes spaces as
 * "+", which mail clients render literally in a mailto subject line — you get
 * "Big+Mango+Studio:+Book+a+call". encodeURIComponent gives %20, which they
 * decode correctly.
 */
export function mailtoLink(subject?: string, body?: string) {
  const parts: string[] = [];
  if (subject) parts.push(`subject=${encodeURIComponent(subject)}`);
  if (body) parts.push(`body=${encodeURIComponent(body)}`);
  const q = parts.join("&");
  return `mailto:${siteConfig.email}${q ? `?${q}` : ""}`;
}
