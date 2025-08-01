
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface ServiceCardProps {
  title: string;
  description: string;
  features: string[];
  price: string;
  image: string;
  index: number;
  isPopular?: boolean;
}

const ServiceCard = ({ title, description, features, price, index, isPopular }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className={`group relative  rounded-xl transition-all duration-500 h-full ${
        isPopular 
          ? "bg-gray-900/50 border-2 border-luxury-accent/50 hover:border-luxury-accent" 
          : "bg-gray-900/30 border border-white/20 hover:border-white/40"
      }`}
    >
      {/* Most Popular Badge */}
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#ffffff] text-white px-6 py-2 rounded-full text-sm font-bold z-10 tracking-wide">
          MOST POPULAR
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 p-8 h-full flex flex-col">
        <div className="mb-6">
          <h3 className="font-luxury text-2xl font-bold text-white mb-4 tracking-wide">
            {title}
          </h3>
          <p className="text-white/70 text-sm leading-relaxed">
            {description}
          </p>
        </div>

        {/* Price */}
        <div className="mb-6">
          <div className="text-white font-bold text-4xl mb-1">
            {price}
          </div>
          <div className="text-white/60 text-sm">/ session</div>
        </div>

        {/* Features */}
        <div className="mb-8 flex-grow">
          <ul className="space-y-3">
            {features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3 text-white/80 text-sm">
                <div className="w-4 h-4 bg-[#ffffff] rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-2.5 h-2.5 text-black" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA Button */}
        <div className="mt-auto">
          <Link to="/contact">
            <Button 
              className={`w-full py-3 rounded-lg font-bold text-sm tracking-wide transition-all duration-300 ${
                isPopular 
                  ? "bg-[#ffffff] text-black hover:bg-[#ffffff]/90" 
                  : "bg-transparent border border-white/40 text-white hover:bg-[#db4226]/10 hover:border-[#db4226]/50"
              }`}
            >
              BOOK NOW
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
