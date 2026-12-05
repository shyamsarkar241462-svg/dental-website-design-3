import { siteConfig } from '@/config/site';

export function ManifestoSection() {
  return (
    <section
      id="manifesto"
      className="border-b border-[rgba(245,242,235,0.12)] bg-canvas px-6 py-20 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-[820px] text-center">
        <p className="font-serif text-[26px] leading-[1.35] font-normal text-ink sm:text-[32px] md:text-[36px]">
          &ldquo;{siteConfig.manifesto.statement}&rdquo;
        </p>
        <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.24em] text-gold">
          {siteConfig.manifesto.established}
        </p>
      </div>
    </section>
  );
}
