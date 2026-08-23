import { ButtonLink } from "@/components/ButtonLink";
import { AvailabilityBadge } from "@/components/AvailabilityBadge";
import { teardown } from "@/content/teardown";
import { mailtoLink, siteConfig } from "@/content/site";

export function TeardownSection() {
  return (
    <section
      id="teardown"
      className="scroll-mt-24 border-y border-white/[0.06] bg-black py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-[2rem] border border-[var(--accent)]/30 bg-[var(--surface-elevated)] p-8 shadow-xl shadow-black/40 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
                {teardown.eyebrow}
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                {teardown.title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-neutral-400">
                {teardown.body}
              </p>
              <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-300">
                {teardown.terms.map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span
                      className="select-none text-[var(--accent)]"
                      aria-hidden
                    >
                      ✓
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-start gap-5 lg:items-stretch">
              <AvailabilityBadge className="self-start" />
              <ButtonLink
                href={mailtoLink(teardown.mailSubject, teardown.mailBody)}
                variant="primary"
                className="w-full justify-center px-8 py-4 text-base"
                track="teardown"
              >
                {teardown.ctaLabel}
              </ButtonLink>
              <p className="text-sm text-neutral-500">
                Or email{" "}
                <a
                  href={mailtoLink(teardown.mailSubject, teardown.mailBody)}
                  className="font-medium text-neutral-300 underline-offset-4 hover:text-white hover:underline"
                >
                  {siteConfig.email}
                </a>{" "}
                with your URL.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
