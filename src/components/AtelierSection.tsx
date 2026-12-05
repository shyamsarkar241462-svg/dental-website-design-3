import { OptimizedImage } from '@/components/agency/OptimizedImage';
import { siteConfig } from '@/config/site';

export function AtelierSection() {
  const { doctor, atelierPillars } = siteConfig;

  return (
    <section
      id="atelier"
      className="border-t border-[rgba(245,242,235,0.12)] bg-surface px-6 py-16 md:px-12 md:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left 6 Cols: Moody B&W Portrait */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-[rgba(245,242,235,0.12)] bg-canvas">
            <OptimizedImage
              src={siteConfig.hero.image}
              alt={`${doctor.name}, ${doctor.role} at ${siteConfig.name}`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover grayscale contrast-125"
            />
          </div>
          <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-muted">
            <span>{doctor.name}</span>
            <span className="text-gold">{doctor.registrationNumber}</span>
          </div>
        </div>

        {/* Right 6 Cols: Story + 3 Crisp Craft Pillars */}
        <div className="lg:col-span-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
            THE ATELIER · BEHIND THE CRAFT
          </p>
          <h2 className="mt-3 font-serif text-[32px] font-normal leading-[1.1] text-ink md:text-[48px]">
            {doctor.name}
          </h2>
          <p className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-muted">
            {doctor.degrees} · {doctor.experience}
          </p>

          <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.7] text-muted sm:text-base">
            {doctor.bio}
          </p>

          <div className="mt-10 space-y-6 border-t border-[rgba(245,242,235,0.12)] pt-8">
            {atelierPillars.map((pillar) => (
              <div key={pillar.title}>
                <h3 className="font-serif text-xl font-normal text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 max-w-[52ch] text-sm leading-[1.6] text-muted">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
