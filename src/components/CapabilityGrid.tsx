import { capabilities } from "@/content/services";

/**
 * Second-tier services grid.
 *
 * Deliberately lighter than ServiceGrid: three columns, smaller cards, a rule
 * instead of a numbered eyebrow. The core build offer has to stay the loudest
 * thing on the page, so these read as "also available" rather than as six more
 * headline services competing with it.
 */
export function CapabilityGrid() {
  return (
    <div className="grid gap-px overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
      {capabilities.map((c) => (
        <article
          key={c.title}
          className="bg-[var(--surface-elevated)] p-6 sm:p-7"
        >
          <span
            className="block h-px w-8 bg-[var(--accent)]"
            aria-hidden
          />
          <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-white">
            {c.title}
          </h3>
          <p className="mt-2.5 text-[0.95rem] leading-relaxed text-neutral-400">
            {c.body}
          </p>
        </article>
      ))}
    </div>
  );
}
