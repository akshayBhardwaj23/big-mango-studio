import { brandGroups } from "@/content/brands";

export function LogoCloud() {
  return (
    <section className="border-y border-white/[0.06] bg-black py-12 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
          {brandGroups.map((group) => (
            <div key={group.label} className="min-w-0">
              <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500 sm:text-left">
                {group.label}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:justify-start sm:gap-x-10">
                {group.names.map((name) => (
                  <span
                    key={name}
                    className="font-[family-name:var(--font-display)] text-lg font-semibold text-white/35 sm:text-xl"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
