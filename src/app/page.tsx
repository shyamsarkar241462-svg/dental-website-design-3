import type { Metadata } from 'next';
import { AtelierSection } from '@/components/AtelierSection';
import { CuratedOfferingsSection } from '@/components/CuratedOfferingsSection';
import { HeroSection } from '@/components/HeroSection';
import { ManifestoSection } from '@/components/ManifestoSection';
import { PrivateInquirySection } from '@/components/PrivateInquirySection';
import { ScarcityBanner } from '@/components/ScarcityBanner';
import { SelectedWorksSection } from '@/components/SelectedWorksSection';
import { WhispersSection } from '@/components/WhispersSection';
import { FAQSchema, PhysicianSchema, ReviewSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  canonicalPath: '/',
});

export default function HomePage() {
  return (
    <>
      <FAQSchema faqs={siteConfig.faqs} />
      <PhysicianSchema />
      <ReviewSchema />
      <HeroSection />
      <ManifestoSection />
      <div className="below-fold">
        <SelectedWorksSection />
      </div>
      <div className="below-fold">
        <CuratedOfferingsSection />
      </div>
      <div className="below-fold">
        <ScarcityBanner />
      </div>
      <div className="below-fold">
        <WhispersSection />
      </div>
      <div className="below-fold">
        <AtelierSection />
      </div>
      <div className="below-fold">
        <PrivateInquirySection />
      </div>
    </>
  );
}
