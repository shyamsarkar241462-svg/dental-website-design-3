import { siteConfig } from '@/config/site';

export function WhispersSection() {
  return (
    <section className="bg-canvas px-6 py-16 md:px-12 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        {/* Monochrome Recognition Strip */}
        <div className="mb-16 border-b border-[rgba(245,242,235,0.12)] pb-10">
          <p className="mb-6 text-center text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
            CLINICAL ACCREDITATIONS &amp; PARTNERS
          </p>
          <div className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
            {siteConfig.recognitions.map((label) => (
              <p
                key={label}
                className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/45"
              >
                {label}
              </p>
            ))}
          </div>
        </div>

        {/* 2-Column Oversized Editorial Testimonials (No Star Ratings) */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          {siteConfig.whispers.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between border-l border-gold/40 pl-6 sm:pl-8"
            >
              <blockquote className="font-serif text-2xl leading-[1.4] font-normal text-ink sm:text-[28px]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <div className="mt-8 flex flex-col gap-1">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink">
                  {item.attribution}
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-gold">
                  {item.commission}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
