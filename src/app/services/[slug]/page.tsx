import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PrivateInquiryForm } from '@/components/PrivateInquiryForm';
import { BreadcrumbSchema, FAQSchema, ServiceSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return siteConfig.services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = siteConfig.services.find((item) => item.slug === slug);

  if (!service) {
    return constructMetadata({ title: 'Offering Not Found', noIndex: true });
  }

  return constructMetadata({
    title: `${service.title} in ${siteConfig.address.city}`,
    description: service.shortDescription,
    canonicalPath: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = siteConfig.services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: service.title, item: `/services/${service.slug}` },
        ]}
      />
      <FAQSchema faqs={service.faqs} />
      <ServiceSchema service={service} />

      <section className="mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-24">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs uppercase tracking-[0.18em] text-muted">
          <Link href="/" className="hover:text-gold">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{service.title}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="font-serif text-4xl font-normal text-ink sm:text-5xl">
              {service.title} in {siteConfig.address.city}
            </h1>

            <div className="mt-6 flex flex-wrap gap-4 text-xs uppercase tracking-[0.16em]">
              <span className="border border-gold/40 bg-surface px-4 py-2 text-gold">
                Investment: {service.priceRange}
              </span>
              <span className="border border-[rgba(245,242,235,0.16)] bg-surface px-4 py-2 text-ink">
                Timeline: {service.duration}
              </span>
            </div>

            <p className="mt-6 max-w-[54ch] text-base leading-[1.7] text-muted">
              {service.fullDescription}
            </p>

            <div className="mt-8 border border-[rgba(245,242,235,0.12)] bg-surface p-7">
              <h2 className="font-serif text-2xl font-normal text-ink">
                Architectural Protocol
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-ink">
                {service.procedureSteps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="font-mono text-xs text-gold mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {service.faqs.length > 0 && (
              <div className="mt-10">
                <h2 className="font-serif text-2xl font-normal text-ink">
                  {service.title} Notes
                </h2>
                <dl className="mt-4 space-y-4">
                  {service.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="border border-[rgba(245,242,235,0.12)] bg-surface p-5"
                    >
                      <dt className="font-serif text-lg text-ink">{faq.question}</dt>
                      <dd className="mt-2 text-sm leading-relaxed text-muted">
                        {faq.answer}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>

          <div className="lg:col-span-6">
            <PrivateInquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
