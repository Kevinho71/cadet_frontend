import {
  HeroSection,
  StatsSection,
  NewsSection,
  ServicesSection,
  DirectoryPreview,
  AboutSection,
  CTASection,
} from './sections';

export function LandingPage() {
  return (
    <div className="landing-page">
      <HeroSection />
      <StatsSection />
      <NewsSection />
      <ServicesSection />
      <DirectoryPreview />
      <AboutSection />
      <CTASection />
    </div>
  );
}

export default LandingPage;
