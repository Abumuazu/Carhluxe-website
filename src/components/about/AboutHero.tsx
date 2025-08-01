
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const AboutHero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=2074&auto=format&fit=crop"
          alt="Luxury sports car"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Breadcrumb */}
      <div className="absolute top-24 left-6 z-20">
        <nav className="text-white/70 text-sm font-medium tracking-wider">
          <span>HOME</span>
          <span className="mx-2">/</span>
          <span className="text-white">BEYOND</span>
        </nav>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl">
            <motion.p 
              className="text-white/80 text-sm font-medium tracking-[0.3em] uppercase mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              DRIVING HUMANS
            </motion.p>
            
            <motion.h1 
              className="font-luxury text-7xl md:text-8xl font-bold text-white mb-8 tracking-wider leading-none"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              BEYOND
            </motion.h1>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-6 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <div className="w-12 h-12 border border-white/30 flex items-center justify-center hover:border-white/60 transition-all duration-300 cursor-pointer">
          <ChevronDown className="w-6 h-6 text-white animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
};

export default AboutHero;
