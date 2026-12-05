import Link from 'next/link';
import { siteConfig } from '@/config/site';

export function Footer() {
  return (
    <footer className="border-t border-[rgba(245,242,235,0.12)] bg-canvas px-6 pt-16 pb-24 text-ink md:px-12 md:pb-14">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 md:grid-cols-3">
        {/* Column 1: Studio Address & By-Appointment-Only */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-ink">
            {siteConfig.wordmark}
          </p>
          <p className="mt-4 max-w-xs text-sm leading-[1.7] text-muted">
            {siteConfig.address.street}, {siteConfig.address.locality},{' '}
            {siteConfig.address.city} {siteConfig.address.postalCode}
          </p>
          <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
            BY APPOINTMENT ONLY · {siteConfig.phone}
          </p>
        </div>

        {/* Column 2: Curated Links */}
        <div className="flex flex-col gap-2.5 text-xs uppercase tracking-[0.18em] text-muted">
          <p className="mb-1 text-[11px] font-semibold text-ink">Atelier</p>
          <Link href="/about" className="hover:text-gold">
            About {siteConfig.doctor.name}
          </Link>
          <Link href="/contact" className="hover:text-gold">
            Private Reservations
          </Link>
          {siteConfig.services.slice(0, 3).map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="hover:text-gold"
            >
              {service.title}
            </Link>
          ))}
        </div>

        {/* Column 3: Socials & Legal */}
        <div className="flex flex-col justify-between gap-6 md:items-end md:text-right">
          <div className="flex flex-wrap gap-6 text-xs uppercase tracking-[0.18em] text-muted">
            {siteConfig.socials.instagram && (
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold"
              >
                Instagram
              </a>
            )}
            <a
              href={siteConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold"
            >
              Google Maps
            </a>
            <Link href="/locations/raja-park" className="hover:text-gold">
              Raja Park Suite
            </Link>
          </div>

          <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
            © {siteConfig.name} · {siteConfig.doctor.registrationNumber}
          </p>
        </div>
      </div>
    </footer>
  );
}
