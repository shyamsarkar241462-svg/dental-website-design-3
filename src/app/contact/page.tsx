import type { Metadata } from 'next';
import { MapFacade } from '@/components/MapFacade';
import { PrivateInquiryForm } from '@/components/PrivateInquiryForm';
import { BreadcrumbSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'Private Reservations & Contact',
  description: `Request a private consultation with ${siteConfig.doctor.name} at ${siteConfig.name} in ${siteConfig.address.locality}, ${siteConfig.address.city}.`,
  canonicalPath: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: 'Contact', item: '/contact' },
        ]}
      />

      <section className="mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-28">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
          PRIVATE RESERVATIONS
        </p>
        <h1 className="mt-3 font-serif text-4xl font-normal text-ink sm:text-5xl">
          Contact {siteConfig.name}
        </h1>
        <p className="mt-3 max-w-[52ch] text-base text-muted">
          Single-patient appointments conducted by {siteConfig.doctor.name} in Raja Park, Jaipur.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-[rgba(245,242,235,0.12)] bg-surface p-7">
              <h2 className="font-serif text-2xl text-ink">Suite Details</h2>
              <dl className="mt-5 space-y-4 text-sm text-muted">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                    Address
                  </dt>
                  <dd className="mt-1 text-ink">
                    {siteConfig.address.street}, {siteConfig.address.locality},{' '}
                    {siteConfig.address.city}, {siteConfig.address.state}{' '}
                    {siteConfig.address.postalCode}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                    Concierge Line
                  </dt>
                  <dd className="mt-1">
                    <a href={`tel:${siteConfig.phone}`} className="text-ink underline hover:text-gold">
                      {siteConfig.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                    Email
                  </dt>
                  <dd className="mt-1">
                    <a href={`mailto:${siteConfig.email}`} className="text-ink underline hover:text-gold">
                      {siteConfig.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                    Hours (By Appointment)
                  </dt>
                  <dd className="mt-1 space-y-1">
                    {siteConfig.openingHours.map((slot) => (
                      <p key={slot.label}>{slot.label}</p>
                    ))}
                  </dd>
                </div>
              </dl>
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block text-xs font-semibold uppercase tracking-[0.18em] text-gold underline"
              >
                Open {siteConfig.name} in Google Maps →
              </a>
            </div>

            <MapFacade />
          </div>

          <div className="lg:col-span-7">
            <PrivateInquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
