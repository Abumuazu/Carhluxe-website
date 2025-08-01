
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AboutHero from "@/components/about/AboutHero";
import AboutOverview from "@/components/about/AboutOverview";

const About = () => {
  return (
    <div className="min-h-screen luxury-gradient text-foreground">
      <Navigation />
      <AboutHero />
      <AboutOverview />
      <Footer />
    </div>
  );
};

export default About;
