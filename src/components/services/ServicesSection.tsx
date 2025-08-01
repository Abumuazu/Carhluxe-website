
import { motion } from "framer-motion";
import ServiceCard from "./ServiceCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const services = [
  {
    title: "EXTERIOR CLEANING",
    description: "Complete exterior transformation with premium washing techniques and protective treatments for a showroom-quality finish.",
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
    ],
    price: "FROM £35",
    image: "/lovable-uploads/c32c6788-5e4a-4fee-afee-604b03113c7f.png"
  },
  {
    title: "FULL VALET",
    description: "Comprehensive interior detailing that sanitizes, cleans, and protects every surface for a fresh, pristine cabin experience.",
    features: [
      "Everything from Mini valet",
      "Vacuuming – Deep clean carpets, seats, and hard-to-reach areas",
      "Dashboard & Trim Cleaning – Wipe down surfaces and remove dust",
      "Seat Cleaning – Shampoo fabric or condition leather seats",
      "Glass & Mirror Cleaning – Streak-free windows and touchscreen cleaning",
      "Steering Wheel & Console Sanitization – Disinfect high-touch areas",
      "Floor Mat Cleaning – Remove dirt and stains",
      "Odor Removal & Air Freshening – Neutralize odors and refresh the scent",
      "Detailing Small Crevices – by Brushes for vents, buttons, and tight spaces",
      "Free carhluxe Air freshener"
    ],
    price: "FROM £50",
    image: "/lovable-uploads/c32c6788-5e4a-4fee-afee-604b03113c7f.png"
  },
  {
    title: "MONTHLY SUBSCRIPTION",
    description: "The complete package combining both interior and exterior services for the ultimate vehicle transformation experience.",
    features: [
      "Mini and Full valet up 3 times a month",

    ],
    price: "FROM £90",
    image: "/lovable-uploads/c32c6788-5e4a-4fee-afee-604b03113c7f.png",
    isPopular: true
  }
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-navy-black to-navy-black/95">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-luxury-accent text-sm font-medium tracking-[0.2em] uppercase mb-4">
            Premium Services
          </p>
          <h2 className="font-luxury text-5xl md:text-6xl font-bold text-white mb-6 tracking-wider">
            LUXURY AUTOMOTIVE
          </h2>
          <h3 className="font-luxury text-4xl md:text-5xl font-bold text-white mb-8 tracking-wider">
            CARE SERVICES
          </h3>
          <div className="w-24 h-0.5 bg-luxury-accent mx-auto mb-8"></div>
          <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Experience unparalleled automotive care with our comprehensive range of premium detailing services. 
            Each service is meticulously crafted to exceed the highest standards of luxury vehicle maintenance.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              features={service.features}
              price={service.price}
              image={service.image}
              index={index}
              isPopular={service.isPopular}
            />
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-white/60 mb-6 text-lg">
            Can't decide? Our experts will help you choose the perfect service for your vehicle.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              // className="luxury-button-primary"
            >
              BOOK CONSULTATION
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="luxury-button"
            >
              VIEW PRICING
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
