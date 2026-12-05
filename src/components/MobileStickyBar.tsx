import Link from 'next/link';
import { siteConfig } from '@/config/site';

export function MobileStickyBar() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${siteConfig.name}, I would like to inquire about a private consultation.`,
  )}`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center gap-3 border-t border-white/15 bg-canvas/90 px-4 backdrop-blur-md md:hidden">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] flex-1 items-center justify-center border border-white/20 text-xs font-semibold uppercase tracking-[0.16em] text-ink hover:border-gold"
      >
        WhatsApp
      </a>
      <Link
        href="/#inquire"
        className="inline-flex min-h-[44px] flex-1 items-center justify-center bg-brand text-xs font-semibold uppercase tracking-[0.16em] text-canvas hover:bg-brand-hover"
      >
        Inquire
      </Link>
    </div>
  );
}
