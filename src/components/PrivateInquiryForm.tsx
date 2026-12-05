'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

const budgetTiers = [
  '₹25,000 – ₹60,000 (Aligners / Whitening)',
  '₹60,000 – ₹1,50,000 (Implants / Veneers)',
  '₹1,50,000+ (Full-Smile Architecture)',
];

export function PrivateInquiryForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [location, setLocation] = useState('Jaipur');
  const [budget, setBudget] = useState(budgetTiers[1] ?? '');
  const [vision, setVision] = useState('');

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = `Private Commission Inquiry — ${siteConfig.name}\n• Name: ${name.trim() || 'Guest'}\n• Phone: ${phone.trim() || 'Not provided'}\n• Preferred Date: ${preferredDate.trim() || 'Flexible'}\n• Location: ${location.trim() || 'Jaipur'}\n• Estimated Investment: ${budget}\n• Vision: ${vision.trim() || 'Private smile consultation'}`;
    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const directWaUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${siteConfig.name}, I would like to inquire about a private consultation with ${siteConfig.doctor.name}.`,
  )}`;

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[rgba(245,242,235,0.12)] bg-surface p-8 md:p-14"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <label
            htmlFor="inquiry-name"
            className="block text-[11px] font-medium uppercase tracking-[0.2em] text-gold"
          >
            Full Name
          </label>
          <input
            id="inquiry-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            placeholder="Your full name"
            className="mt-2 min-h-[44px] w-full border-b border-white/20 bg-transparent py-2.5 text-base text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-phone"
            className="block text-[11px] font-medium uppercase tracking-[0.2em] text-gold"
          >
            Phone / WhatsApp
          </label>
          <input
            id="inquiry-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
            }}
            placeholder="+91 98290 XXXXX"
            className="mt-2 min-h-[44px] w-full border-b border-white/20 bg-transparent py-2.5 text-base text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-date"
            className="block text-[11px] font-medium uppercase tracking-[0.2em] text-gold"
          >
            Preferred Consultation Date
          </label>
          <input
            id="inquiry-date"
            name="preferredDate"
            type="text"
            value={preferredDate}
            onChange={(e) => {
              setPreferredDate(e.target.value);
            }}
            placeholder="e.g. Next Tuesday Morning"
            className="mt-2 min-h-[44px] w-full border-b border-white/20 bg-transparent py-2.5 text-base text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-location"
            className="block text-[11px] font-medium uppercase tracking-[0.2em] text-gold"
          >
            City / Locality
          </label>
          <input
            id="inquiry-location"
            name="location"
            type="text"
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
            }}
            placeholder="Jaipur / Outstation"
            className="mt-2 min-h-[44px] w-full border-b border-white/20 bg-transparent py-2.5 text-base text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="inquiry-budget"
            className="block text-[11px] font-medium uppercase tracking-[0.2em] text-gold"
          >
            Estimated Investment Range
          </label>
          <select
            id="inquiry-budget"
            name="budget"
            value={budget}
            onChange={(e) => {
              setBudget(e.target.value);
            }}
            className="mt-2 min-h-[44px] w-full border-b border-white/20 bg-surface py-2.5 text-base text-ink focus:border-gold focus:outline-none"
          >
            {budgetTiers.map((tier) => (
              <option key={tier} value={tier} className="bg-surface text-ink">
                {tier}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="inquiry-vision"
            className="block text-[11px] font-medium uppercase tracking-[0.2em] text-gold"
          >
            Brief Smile Vision
          </label>
          <textarea
            id="inquiry-vision"
            name="vision"
            rows={3}
            value={vision}
            onChange={(e) => {
              setVision(e.target.value);
            }}
            placeholder="Share your goals (e.g., porcelain veneers, gap closure, zirconia implant)..."
            className="mt-2 w-full border-b border-white/20 bg-transparent py-2.5 text-base text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex min-h-[48px] items-center justify-center gap-3 bg-brand px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-canvas transition-colors duration-500 hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <span>Submit Inquiry</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <a
          href={directWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] inline-flex items-center text-xs font-medium uppercase tracking-[0.16em] text-muted transition-colors hover:text-gold"
        >
          Prefer WhatsApp? Message Studio Direct →
        </a>
      </div>
    </form>
  );
}
