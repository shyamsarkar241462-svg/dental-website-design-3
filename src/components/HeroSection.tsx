import Link from 'next/link';
import { ArrowDown } from 'lucide-react';
import { OptimizedImage } from '@/components/agency/OptimizedImage';
import { siteConfig } from '@/config/site';

export function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-80px)] w-full items-end overflow-hidden bg-canvas">
      <OptimizedImage
        src={siteConfig.hero.image}
        alt={`${siteConfig.name} private dental studio in ${siteConfig.address.locality}, ${siteConfig.address.city}`}
        fill
        isLcp
        sizes="100vw"
        className="object-cover object-center opacity-55"
      />

      <div
        className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/55 to-canvas/20"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 pt-24 pb-14 md:px-12 md:pb-20">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
          {siteConfig.hero.eyebrow}
        </p>

        <h1 className="mt-4 max-w-4xl font-serif text-[40px] font-normal leading-[1.02] tracking-[-0.02em] text-ink sm:text-[56px] lg:text-[74px]">
          {siteConfig.hero.headline}
        </h1>

        <div className="mt-8 flex flex-col justify-between gap-6 border-t border-[rgba(245,242,235,0.16)] pt-6 md:flex-row md:items-end">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
            <p className="max-w-[44ch] text-[15px] leading-[1.7] text-muted sm:text-base">
              {siteConfig.hero.subtext}
            </p>
            <Link
              href="/#inquire"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center bg-brand px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-canvas transition-colors duration-500 hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {siteConfig.hero.ctaLabel}
            </Link>
          </div>

          <a
            href="#manifesto"
            className="hidden items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-muted transition-colors hover:text-gold md:inline-flex"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
