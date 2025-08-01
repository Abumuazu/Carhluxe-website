
import { motion } from "framer-motion";
import { Shield, Star, MapPin, Leaf } from "lucide-react";
import { Button } from "./ui/button";

const WhyChooseUsSection = () => {
  const features = [
    {
      icon: Star,
      title: "Unwavering Excellence",
      description: "Our hand‑picked detailing artisans undergo rigorous training to deliver impeccable results."
    },
    {
      icon: Shield,
      title: "Luxury‑Grade Products",
      description: "We use only top‑tier, eco‑friendly formulas trusted by supercar manufacturers."
    },
    {
      icon: MapPin,
      title: "White‑Glove Convenience",
      description: "Mobile valeting that fits your schedule—at home, at work, wherever you are."
    },
    {
      icon: Leaf,
      title: "Eco‑Responsible",
      description: "Biodegradable products keep your car—and the planet—sparkling."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-luxury text-5xl md:text-6xl font-bold text-white mb-6 tracking-wider">
            Because Your Car Deserves
          </h2>
          <h3 className="font-luxury text-4xl md:text-5xl font-bold text-accent-color mb-8 tracking-wider">
            First‑Class Treatment
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-800/50 backdrop-blur-xl border border-white/10 rounded-xl p-6 text-center hover:border-accent-color/30 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-[#ffffff] rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-8 h-8 text-black" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">{feature.title}</h4>
              <p className="text-white/70 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Button className="bg-[#ffffff] hover:bg-[#f6f6f0] text-black font-bold px-8 py-3 text-lg rounded-full transition-all duration-300 transform hover:scale-105">
            Discover Our Difference
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
