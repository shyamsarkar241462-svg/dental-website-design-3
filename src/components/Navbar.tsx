import Link from 'next/link';
import { MobileMenu } from '@/components/MobileMenu';
import { siteConfig } from '@/config/site';

const navLinks = [
  { href: '/#archive', label: 'Selected Work' },
  { href: '/#offerings', label: 'Offerings' },
  { href: '/#atelier', label: 'Atelier' },
  { href: '/#inquire', label: 'Inquire' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 h-[80px] w-full border-b border-[rgba(245,242,235,0.12)] bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-6 md:px-12">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center text-sm font-semibold uppercase tracking-[0.28em] text-ink transition-colors hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          {siteConfig.wordmark}
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-10 md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-2 text-xs font-medium uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#inquire"
            className="hidden min-h-[44px] items-center justify-center border border-gold/60 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition-colors duration-500 hover:bg-gold hover:text-canvas focus:outline-none focus-visible:ring-2 focus-visible:ring-gold md:inline-flex"
          >
            Check Availability
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
