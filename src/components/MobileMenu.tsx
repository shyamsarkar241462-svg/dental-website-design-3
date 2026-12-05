'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/#archive', label: 'Selected Work' },
  { href: '/#offerings', label: 'Offerings' },
  { href: '/#atelier', label: 'Atelier' },
  { href: '/#inquire', label: 'Inquire' },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        aria-controls="editorial-mobile-drawer"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[rgba(245,242,235,0.2)] bg-canvas text-ink hover:border-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div
          id="editorial-mobile-drawer"
          className="absolute top-[80px] right-0 left-0 z-50 border-b border-[rgba(245,242,235,0.12)] bg-canvas px-6 py-6"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  setOpen(false);
                }}
                className="flex min-h-[44px] items-center border-b border-[rgba(245,242,235,0.08)] py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#inquire"
              onClick={() => {
                setOpen(false);
              }}
              className="mt-4 inline-flex min-h-[44px] items-center justify-center border border-gold/60 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink hover:bg-gold hover:text-canvas"
            >
              Check Availability
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
