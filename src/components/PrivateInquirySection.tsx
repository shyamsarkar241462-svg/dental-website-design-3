import { PrivateInquiryForm } from '@/components/PrivateInquiryForm';

export function PrivateInquirySection() {
  return (
    <section
      id="inquire"
      className="border-t border-[rgba(245,242,235,0.12)] bg-canvas px-6 py-16 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-[1000px]">
        <div className="mb-12 text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
            PRIVATE INQUIRY
          </p>
          <h2 className="mt-3 font-serif text-[32px] font-normal leading-[1.1] text-ink md:text-[52px]">
            Request a Private Consultation
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-[15px] leading-[1.7] text-muted sm:text-base">
            All consultations are conducted personally by Dr. Aian Khan in our Raja Park suite by prior reservation.
          </p>
        </div>

        <PrivateInquiryForm />
      </div>
    </section>
  );
}
