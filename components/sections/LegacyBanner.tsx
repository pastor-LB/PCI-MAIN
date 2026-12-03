import Link from "next/link";

export default function LegacyBanner() {
  return (
    <section className="bg-brand-purple-dark px-4 py-10 text-center text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 md:flex-row md:justify-between md:text-left">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold-light">
            2027 Legacy of Hope
          </p>
          <p className="mt-1 font-heading text-2xl font-semibold sm:text-3xl">
            Become part of the legacy. Help us reach $75,000.
          </p>
        </div>
        <Link
          href="/legacy-of-hope"
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-brand-gold px-8 py-4 font-bold uppercase tracking-wide text-brand-purple-dark transition-colors hover:bg-brand-gold-light"
        >
          Make a Pledge
        </Link>
      </div>
    </section>
  );
}
