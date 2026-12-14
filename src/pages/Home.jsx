import HeroSection from '../components/home/HeroSection';
import FloatingSearchPanel from '../components/home/FloatingSearchPanel';
import FeaturedPropertiesSection from '../components/home/FeaturedPropertiesSection';
import AboutPreviewSection from '../components/home/AboutPreviewSection';
import FeaturedProjectsSection from '../components/home/FeaturedProjectsSection';
import WhyChooseUsSection from '../components/home/WhyChooseUsSection';
import PropertyCategoriesSection from '../components/home/PropertyCategoriesSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import HomeCTA from '../components/home/HomeCTA';

export default function Home() {
  return (
    <>
      <HeroSection />
      <FloatingSearchPanel />
      <FeaturedPropertiesSection />
      <AboutPreviewSection />
      <FeaturedProjectsSection />
      <WhyChooseUsSection />
      <PropertyCategoriesSection />
      <TestimonialsSection />
      <HomeCTA />
    </>
  );
}
