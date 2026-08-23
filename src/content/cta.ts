/** Primary booking CTA copy sitewide (visible label + mailto subject). */

/**
 * Prefilled body for enquiry CTAs.
 *
 * Since there's no contact form, this is what qualifies the lead: the prospect
 * gets a short structure to fill in instead of a blank compose window, which is
 * most of what a form would have bought us — with no backend.
 */
export const enquiryBody = [
  "Hi Akshay,",
  "",
  "Product / company:",
  "What it does (one line):",
  "Current site (if any):",
  "What I need:",
  "Deadline:",
  "Rough budget:",
  "",
  "Thanks,",
].join("\n");

export const bookConversionPlan = {
  label: "Book a call: get a clear conversion plan",
  mailSubject: "Big Mango Studio: Book a call (conversion plan)",
  mailBody: enquiryBody,
} as const;

export const getWebsite7Days = {
  label: "Get your website in 7 days",
  mailSubject: "Big Mango Studio: Get your website in 7 days",
  mailBody: enquiryBody,
} as const;
