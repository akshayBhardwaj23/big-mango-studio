import { availabilityLine } from "@/content/availability";

/**
 * Server component on purpose: the line is computed once per render on the
 * server, so there's no hydration mismatch and no client-side date logic.
 */
export function AvailabilityBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 ${className}`}
    >
      <span className="relative flex h-2 w-2" aria-hidden>
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
      </span>
      {availabilityLine()}
    </span>
  );
}
