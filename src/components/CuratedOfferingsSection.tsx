'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { OptimizedImage } from '@/components/agency/OptimizedImage';
import { siteConfig } from '@/config/site';

export function CuratedOfferingsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const activeOffering =
    hoveredIndex !== null ? siteConfig.curatedOfferings[hoveredIndex] : null;

  return (
    <section
      id="offerings"
      className="relative border-t border-[rgba(245,242,235,0.12)] bg-canvas px-6 py-16 md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
              CURATED OFFERINGS
            </p>
            <h2 className="mt-3 font-serif text-[32px] font-normal leading-[1.1] text-ink md:text-[48px]">
              Architectural Dentistry
            </h2>
          </div>

          {activeOffering && (
            <div className="hidden h-24 w-32 overflow-hidden border border-[rgba(245,242,235,0.16)] bg-surface lg:block relative">
              <OptimizedImage
                src={activeOffering.previewImage}
                alt={activeOffering.title}
                fill
                sizes="128px"
                className="object-cover"
              />
            </div>
          )}
        </div>

        <div className="border-t border-[rgba(245,242,235,0.12)]">
          {siteConfig.curatedOfferings.map((item, idx) => (
            <Link
              key={item.number}
              href={`/services/${item.slug}`}
              onMouseEnter={() => {
                setHoveredIndex(idx);
              }}
              onMouseLeave={() => {
                setHoveredIndex(null);
              }}
              className="group grid grid-cols-1 items-center gap-4 border-b border-[rgba(245,242,235,0.12)] py-7 transition-colors duration-500 hover:bg-surface-hover md:grid-cols-12 md:gap-8 md:px-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <div className="flex items-baseline gap-5 md:col-span-5">
                <span className="font-mono text-xs tracking-[0.2em] text-gold">
                  {item.number}
                </span>
                <h3 className="font-serif text-[28px] font-normal text-ink transition-colors group-hover:text-gold md:text-[36px]">
                  {item.title}
                </h3>
              </div>

              <p className="text-sm leading-[1.6] text-muted md:col-span-4">
                {item.scope}
              </p>

              <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-ink">
                  {item.investment}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-gold transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
