import { faqItems } from "@/content/faq";
import { founder } from "@/content/founder";
import { siteConfig } from "@/content/site";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Content is authored by us in src/content, not user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Drives FAQ rich results in Google. Must mirror what's rendered in FaqShort. */
export function FaqJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      }}
    />
  );
}

export function OrganizationJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        name: siteConfig.name,
        url: siteConfig.url,
        email: siteConfig.email,
        description: siteConfig.description,
        image: `${siteConfig.url}/opengraph-image`,
        areaServed: "Worldwide",
        founder: {
          "@type": "Person",
          name: founder.name,
          jobTitle: "Founder & Lead Engineer",
          url: founder.site,
          sameAs: [founder.linkedin, founder.github],
        },
        knowsAbout: [
          "SaaS marketing websites",
          "AI product launch sites",
          "Conversion rate optimization",
          "Next.js",
          "React",
          // Second-tier services (src/content/services.ts). Listed so the
          // studio surfaces for founders searching the channel, not just
          // the build.
          "Brand identity design",
          "Paid advertising campaigns",
          "Search engine optimization",
          "Lifecycle and email marketing",
          "Social media creative",
          "Marketing analytics",
        ],
      }}
    />
  );
}
