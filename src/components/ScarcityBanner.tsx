import Link from 'next/link';
import { siteConfig } from '@/config/site';

export function ScarcityBanner() {
  return (
    <section
      aria-label="Private commission availability"
      className="border-y border-gold/25 bg-surface px-6 py-12 md:px-12 md:py-16"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="flex items-center gap-3 lg:col-span-3">
          <span
            className="animate-gold-pulse h-2 w-2 bg-gold"
            aria-hidden="true"
          />
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
            {siteConfig.scarcity.status}
          </span>
        </div>

        <p className="font-serif text-xl leading-[1.4] text-ink sm:text-2xl lg:col-span-6">
          {siteConfig.scarcity.headline}
        </p>

        <div className="flex lg:col-span-3 lg:justify-end">
          <Link
            href="/#inquire"
            className="inline-flex min-h-[48px] w-full items-center justify-center bg-brand px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-canvas transition-colors duration-500 hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:w-auto"
          >
            {siteConfig.scarcity.ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
