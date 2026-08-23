"use client";

import { useSyncExternalStore } from "react";
import type { Currency } from "@/content/pricing";

const STORAGE_KEY = "bms:currency";

function detectCurrency(): Currency {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "inr" || stored === "usd") return stored;
  } catch {
    // localStorage can throw in private mode / blocked-cookie contexts
  }

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
    if (tz === "Asia/Calcutta" || tz === "Asia/Kolkata") return "inr";
    if (navigator.language?.toLowerCase().endsWith("-in")) return "inr";
  } catch {
    // fall through
  }

  return "usd";
}

const EVENT = "bms:currency-change";

/** In-memory mirror so getSnapshot stays referentially stable between changes. */
let snapshot: Currency | null = null;

function getSnapshot(): Currency {
  if (snapshot === null) snapshot = detectCurrency();
  return snapshot;
}

/** SSR renders INR; React reconciles to the detected value after hydration. */
function getServerSnapshot(): Currency {
  return "inr";
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  // Keep other tabs in sync.
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/**
 * Currency state for the pricing section.
 *
 * Backed by localStorage + locale detection, which are external systems — so
 * this reads them through useSyncExternalStore rather than syncing into state
 * inside an effect.
 */
export function useCurrency() {
  const currency = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const choose = (next: Currency) => {
    snapshot = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // non-fatal: the toggle still works for this session
    }
    window.dispatchEvent(new Event(EVENT));
  };

  return { currency, choose };
}

const options: { value: Currency; label: string }[] = [
  { value: "inr", label: "₹ INR" },
  { value: "usd", label: "$ USD" },
];

export function CurrencyToggle({
  currency,
  onChange,
}: {
  currency: Currency;
  onChange: (next: Currency) => void;
}) {
  return (
    <div
      className="inline-flex items-center rounded-full border border-white/15 bg-black/30 p-1"
      role="group"
      aria-label="Currency"
    >
      {options.map((opt) => {
        const active = opt.value === currency;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-pressed={active}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
              active
                ? "bg-[var(--accent)] text-white"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
