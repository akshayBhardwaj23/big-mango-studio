export type Testimonial = {
  quote: string;
  /** Real first + last name. Required: anonymous quotes read as fabricated. */
  name: string;
  /** e.g. "Founder", "Head of Product" */
  role: string;
  company: string;
  /** Link to the person or company so the quote is verifiable */
  href?: string;
  /** Headshot under /public/testimonials/ */
  avatar?: string;
};

/**
 * Only real, attributable quotes belong here.
 *
 * TestimonialsSection renders nothing while this is empty, so the homepage
 * simply skips the section rather than showing anonymous filler.
 *
 * TODO: collect quotes from Fuchsia Shaw, Slick Stiles, and ZYYP. Each needs a
 * real name, role, and company — plus a headshot in /public/testimonials/ and a
 * link to the person or company if they'll allow it.
 */
export const testimonials: Testimonial[] = [];
