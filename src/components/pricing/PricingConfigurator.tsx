
import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface PricingPackage {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  isPopular?: boolean;
}

const PricingConfigurator = () => {
  const [selectedVehicleSize, setSelectedVehicleSize] = useState("sedan");
  const [selectedCondition, setSelectedCondition] = useState("good");

  const vehicleSizes = [
    { id: "sedan", label: "Sedan" },
    { id: "suv", label: "SUV" },
    { id: "exotic", label: "Exotic" },
  ];

  const vehicleConditions = [
    { id: "good", label: "Good" },
    { id: "moderate", label: "Moderate" },
    { id: "poor", label: "Poor" },
  ];

  const basePricing: Record<string, PricingPackage> = {
    essential: {
      id: "essential",
      name: "Mini valet",
      price: 35,
      description: "Perfect for regular maintenance detailing to keep your vehicle in pristine condition.",
      features: [
        "Pre-Wash & Rinse – Loosen dirt and grime with a gentle water rinse",
        "Snow Foam Application – Cover the car in thick foam to lift contaminants",
        "Hand Wash – Safe, scratch-free wash using premium cleaning solutions",
        "Wheel & Tire Cleaning – Deep clean rims, tires, and brake dust buildup",
        "Bug & Tar Removal – Special treatment for stubborn stains and residues",
        "Glass & Mirror Cleaning – Streak-free clarity on all windows and mirrors",
        "Waxing – Restore shine and protect paint with high-quality wax",
        "Interior Vacuum",
        "Final Inspection & Finishing Touches – Ensure a flawless showroom finish",
        "Free Carhluxe Air Freshener"
      ]
    },
    premium: {
      id: "premium",
      name: "Premium Package",
      price: 299,
      description: "Enhanced protection and deeper cleaning for vehicles needing extra attention.",
      features: [
        "All Essential Package services",
        "Clay bar decontamination",
        "One-step paint enhancement",
        "Interior deep cleaning",
        "Leather conditioning",
        "Premium carnauba wax",
        "Engine bay detailing",
        "Exterior trim restoration"
      ],
      isPopular: true
    },
    ultimate: {
      id: "ultimate",
      name: "Ultimate Package",
      price: 599,
      description: "Our signature service for vehicles deserving the highest level of care and protection.",
      features: [
        "All Premium Package services",
        "Multi-stage paint correction",
        "Ceramic coating application",
        "Interior sanitization",
        "Leather deep conditioning",
        "Glass polishing & protection",
        "Wheel removal & cleaning",
        "Paint protection film",
        "12-month protection warranty"
      ]
    }
  };

  const calculatePrice = (basePrice: number) => {
    let multiplier = 1;
    
    // Vehicle size multiplier
    if (selectedVehicleSize === "suv") multiplier *= 1.3;
    if (selectedVehicleSize === "exotic") multiplier *= 1.5;
    
    // Condition multiplier
    if (selectedCondition === "moderate") multiplier *= 1.2;
    if (selectedCondition === "poor") multiplier *= 1.4;
    
    return Math.round(basePrice * multiplier);
  };

  return (
    <section className="min-h-screen bg-navy-black py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-luxury text-5xl md:text-6xl font-bold text-white mb-6"
          >
            Pricing <span className="text-luxury-accent">Configurator</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/70 max-w-3xl mx-auto"
          >
            Select your vehicle size and condition to receive a customized quote for our premium detailing packages.
          </motion.p>
          <div className="w-24 h-1 bg-luxury-accent mx-auto mt-6"></div>
        </div>

        {/* Vehicle Configuration */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Vehicle Size</h3>
            <div className="grid grid-cols-3 gap-4">
              {vehicleSizes.map((size) => (
                <button
                  key={size.id}
                  onClick={() => setSelectedVehicleSize(size.id)}
                  className={`p-4 border rounded-lg transition-all duration-300 ${
                    selectedVehicleSize === size.id
                      ? "border-luxury-accent bg-luxury-accent/10 text-luxury-accent"
                      : "border-white/20 text-white/70 hover:border-white/40"
                  }`}
                >
                  {size.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Vehicle Condition</h3>
            <div className="grid grid-cols-3 gap-4">
              {vehicleConditions.map((condition) => (
                <button
                  key={condition.id}
                  onClick={() => setSelectedCondition(condition.id)}
                  className={`p-4 border rounded-lg transition-all duration-300 ${
                    selectedCondition === condition.id
                      ? "border-luxury-accent bg-luxury-accent/10 text-luxury-accent"
                      : "border-white/20 text-white/70 hover:border-white/40"
                  }`}
                >
                  {condition.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing Packages */}
        <div className="grid md:grid-cols-3 gap-8">
          {Object.values(basePricing).map((pkg) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`relative bg-gradient-to-b from-white/5 to-white/2 backdrop-blur-lg border rounded-xl p-8 ${
                pkg.isPopular ? "border-luxury-accent" : "border-white/10"
              }`}
            >
              {pkg.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-luxury-accent text-white px-6 py-2 rounded-full text-sm font-bold">
                  MOST POPULAR
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-white mb-4">{pkg.name}</h3>
              <p className="text-white/70 mb-6">{pkg.description}</p>
              
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">
                  ${calculatePrice(pkg.price)}
                </span>
                <span className="text-white/70"> / session</span>
              </div>
              
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-luxury-accent flex-shrink-0" />
                    <span className="text-white/80 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link to="/contact">
                <Button 
                  className={`w-full ${
                    pkg.isPopular ? "luxury-button-primary" : "luxury-button"
                  }`}
                >
                  Book Now
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingConfigurator;
