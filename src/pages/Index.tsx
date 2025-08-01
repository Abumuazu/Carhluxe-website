
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import PinterestGridSection from "@/components/PinterestGridSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import ServicesSection from "@/components/services/ServicesSection";
import ProcessSection from "@/components/process/ProcessSection";
import CoverageAreasSection from "@/components/CoverageAreasSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen luxury-gradient text-foreground overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <PinterestGridSection />
      <WhyChooseUsSection />
      <ServicesSection />
      <ProcessSection />
      <CoverageAreasSection />
      <Footer />
    </div>
  );
};

export default Index;
