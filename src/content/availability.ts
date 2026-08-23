/**
 * Availability signal shown near the CTAs.
 *
 * The slot count varies 2-4 by month. It is derived from the month itself, not
 * Math.random(), so every visitor sees the same number for the whole month —
 * a figure that changes between page refreshes reads as fake immediately.
 *
 * ⚠️ This is a generated number, not your real calendar. If you actually know
 * your capacity, set OVERRIDE_SLOTS and it wins. Don't leave a slot count up
 * that you can't honour if someone asks about it on a call.
 */

/** Set to a number (e.g. 2) to state real capacity. null = derive from month. */
export const OVERRIDE_SLOTS: number | null = null;

const MIN_SLOTS = 2;
const MAX_SLOTS = 4;

/**
 * Deterministic pseudo-random in [0, 1) from an integer seed. Same seed always
 * gives the same value, so the number is stable for a given month.
 */
function seededUnit(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export function slotsForMonth(date: Date = new Date()): number {
  if (OVERRIDE_SLOTS !== null) return OVERRIDE_SLOTS;
  const seed = date.getFullYear() * 12 + date.getMonth();
  const span = MAX_SLOTS - MIN_SLOTS + 1;
  return MIN_SLOTS + Math.floor(seededUnit(seed) * span);
}

export function monthName(date: Date = new Date()): string {
  return date.toLocaleString("en-US", { month: "long" });
}

export function availabilityLine(date: Date = new Date()): string {
  const slots = slotsForMonth(date);
  return `Taking ${slots} new ${slots === 1 ? "project" : "projects"} in ${monthName(date)}`;
}
