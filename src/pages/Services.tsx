
import Navigation from "@/components/Navigation";
import PricingConfigurator from "@/components/pricing/PricingConfigurator";

const Services = () => {
  return (
    <div className="min-h-screen luxury-gradient text-foreground">
      <Navigation />
      <div className="pt-24">
        <div className="container mx-auto px-6 text-center mb-12">
          <h1 className="font-luxury text-6xl md:text-7xl font-bold text-white mb-6 tracking-wider">
            SERVICES
          </h1>
        </div>
        <PricingConfigurator />
      </div>
    </div>
  );
};

export default Services;
