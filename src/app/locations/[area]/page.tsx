import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PrivateInquiryForm } from '@/components/PrivateInquiryForm';
import { BreadcrumbSchema, FAQSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

interface LocationPageProps {
  params: Promise<{ area: string }>;
}

export function generateStaticParams() {
  return siteConfig.localities.map((locality) => ({
    area: locality.slug,
  }));
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { area } = await params;
  const locality = siteConfig.localities.find((item) => item.slug === area);

  if (!locality) {
    return constructMetadata({ title: 'Location Not Found', noIndex: true });
  }

  return constructMetadata({
    title: `${siteConfig.nicheLabel} in ${locality.name}, ${locality.city}`,
    description: `${siteConfig.name} (${siteConfig.doctor.name}) serves ${locality.name} (${locality.postalCode}). ${locality.description}`,
    canonicalPath: `/locations/${locality.slug}`,
  });
}

export default async function LocationDetailPage({ params }: LocationPageProps) {
  const { area } = await params;
  const locality = siteConfig.localities.find((item) => item.slug === area);

  if (!locality) {
    notFound();
  }

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: `${locality.name}, ${locality.city}`, item: `/locations/${locality.slug}` },
        ]}
      />
      <FAQSchema faqs={locality.faqs} />

      <section className="mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-24">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs uppercase tracking-[0.18em] text-muted">
          <Link href="/" className="hover:text-gold">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{locality.name}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="font-serif text-4xl font-normal text-ink sm:text-5xl">
              {siteConfig.nicheLabel} in {locality.name}, {locality.city}
            </h1>
            <p className="mt-4 max-w-[54ch] text-base leading-[1.7] text-muted">
              {locality.description}
            </p>

            <div className="mt-8 border border-[rgba(245,242,235,0.12)] bg-surface p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                Suite Landmarks ({locality.postalCode})
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {locality.landmarks.map((landmark) => (
                  <li
                    key={landmark}
                    className="border border-[rgba(245,242,235,0.16)] bg-canvas px-3 py-1 text-xs text-ink"
                  >
                    {landmark}
                  </li>
                ))}
              </ul>

              <ul className="mt-6 space-y-2.5 text-sm text-ink">
                {locality.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-gold" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <h2 className="mt-10 font-serif text-2xl font-normal text-ink">
              Curated Commissions for {locality.name}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {siteConfig.services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="border border-[rgba(245,242,235,0.12)] bg-surface p-5 transition-colors hover:border-gold"
                >
                  <h3 className="font-serif text-xl text-ink">{service.title}</h3>
                  <p className="mt-1 text-xs text-gold">{service.priceRange}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <PrivateInquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
