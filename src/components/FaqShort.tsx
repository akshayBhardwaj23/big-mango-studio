import { faqItems } from "@/content/faq";

export function FaqShort() {
  return (
    <div className="divide-y divide-white/10 rounded-[1.75rem] border border-white/[0.08] bg-[var(--surface-elevated)]">
      {faqItems.map((item) => (
        <details
          key={item.q}
          className="px-5 py-5 sm:px-8 sm:py-6 [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-medium text-white">
            <span>{item.q}</span>
            <span className="text-xl font-light text-[var(--accent)]">+</span>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-neutral-400 sm:text-base">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}
