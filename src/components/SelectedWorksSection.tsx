'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { OptimizedImage } from '@/components/agency/OptimizedImage';
import { type ArchiveCategory, siteConfig } from '@/config/site';

const categories: ArchiveCategory[] = ['All', 'Veneers', 'Aligners', 'Implants'];

export function SelectedWorksSection() {
  const [activeCategory, setActiveCategory] = useState<ArchiveCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? siteConfig.archiveCases
      : siteConfig.archiveCases.filter((item) => item.category === activeCategory);

  return (
    <section
      id="archive"
      className="bg-canvas px-6 py-16 md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[rgba(245,242,235,0.12)] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
              SELECTED ARCHIVE
            </p>
            <h2 className="mt-3 font-serif text-[32px] font-normal leading-[1.1] text-ink md:text-[48px]">
              Recent Commissions
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-6"
            role="tablist"
            aria-label="Filter commissions by specialty"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(cat);
                  }}
                  className={`min-h-[44px] border-b pb-1 text-xs font-medium uppercase tracking-[0.18em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    isActive
                      ? 'border-gold text-ink'
                      : 'border-transparent text-muted hover:text-ink'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 2-Column Editorial Stagger */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-14 lg:gap-20">
          {filtered.map((item, idx) => {
            const isRightColumn = idx % 2 === 1;
            const aspectClass =
              item.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-[4/3]';

            return (
              <article
                key={item.id}
                className={`group ${isRightColumn ? 'md:mt-16' : ''}`}
              >
                <Link
                  href="/#inquire"
                  className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <div className={`relative w-full overflow-hidden bg-surface ${aspectClass}`}>
                    <OptimizedImage
                      src={item.image}
                      alt={`${item.title} — ${item.summary}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-canvas/60 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                    <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 bg-canvas/90 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      Inquire Similar
                      <ArrowRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="mt-4 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h3 className="font-serif text-2xl font-normal text-ink transition-colors group-hover:text-gold">
                      {item.title}
                    </h3>
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                      {item.locationYear}
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
