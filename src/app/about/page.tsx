import type { Metadata } from 'next';
import Link from 'next/link';
import { BreadcrumbSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: `About ${siteConfig.name}`,
  description: `Discover ${siteConfig.name} and ${siteConfig.doctor.name} in ${siteConfig.address.locality}, ${siteConfig.address.city}.`,
  canonicalPath: '/about',
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: 'About', item: '/about' },
        ]}
      />

      <section className="mx-auto max-w-[1100px] px-6 py-16 md:px-12 md:py-28">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
          THE ATELIER · EST. 2016
        </p>
        <h1 className="mt-4 font-serif text-4xl font-normal leading-[1.06] text-ink sm:text-5xl md:text-6xl">
          {siteConfig.name} — Led by {siteConfig.doctor.name}
        </h1>
        <p className="mt-6 max-w-[56ch] text-base leading-[1.7] text-muted sm:text-lg">
          {siteConfig.doctor.bio}
        </p>

        <div className="mt-12 grid gap-8 border border-[rgba(245,242,235,0.12)] bg-surface p-8 sm:grid-cols-3">
          <div>
            <p className="font-serif text-3xl text-gold">{siteConfig.doctor.experience}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">
              MDS Clinical Practice
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl text-gold">18 / Quarter</p>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">
              Full-Smile Commissions
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl text-gold">{siteConfig.address.locality}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">
              {siteConfig.address.city} Private Suite
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="inline-flex min-h-[48px] items-center justify-center bg-brand px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-canvas transition-colors hover:bg-brand-hover"
          >
            Request Private Consultation
          </Link>
          <Link
            href="/#offerings"
            className="inline-flex min-h-[48px] items-center justify-center border border-[rgba(245,242,235,0.2)] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-gold"
          >
            Explore Curated Offerings
          </Link>
        </div>
      </section>
    </>
  );
}
