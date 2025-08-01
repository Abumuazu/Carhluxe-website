
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const processes = [
  {
    id: 1,
    step: "STEP 01",
    title: "CONSULTATION",
    subtitle: "we have propositions for everybody",
    description: "We begin with a personalized consultation to understand your vehicle’s needs and your expectations, ensuring a tailored service plan for every client.",
    image: "/lovable-uploads/e0163faf-6baa-4a91-8df3-084bf2f0bbc1.png"
  },
  {
    id: 2,
    step: "STEP 02", 
    title: "TRANSFORMATION",
    subtitle: "precision meets perfection",
    description: "Our experts meticulously restore and enhance every detail using premium products and techniques to achieve exceptional results.",
    image: "/lovable-uploads/e0163faf-6baa-4a91-8df3-084bf2f0bbc1.png"
  },
  {
    id: 3,
    step: "STEP 03",
    title: "PROTECTION",
    subtitle: "preserving excellence", 
    description: "Advanced protection systems applied to maintain your investment and ensure lasting results for years to come.",
    image: "/lovable-uploads/e0163faf-6baa-4a91-8df3-084bf2f0bbc1.png"
  }
];

const ProcessSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextProcess = () => {
    setCurrentIndex((prev) => (prev + 1) % processes.length);
  };

  const prevProcess = () => {
    setCurrentIndex((prev) => (prev - 1 + processes.length) % processes.length);
  };

  return (
    <section id="process" className="min-h-screen relative overflow-hidden bg-black">
      {/* Content */}
      <div className="relative z-10 h-screen flex items-center">
        <div className="w-full max-w-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-1 lg:grid-cols-2 h-screen"
            >
              {/* Left Side - Large Car Background */}
              <div className="relative bg-gradient-to-br from-gray-800 to-black overflow-hidden">
                <motion.div
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.2, delay: 0.3 }}
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${processes[currentIndex].image})` }}
                />
                <div className="absolute inset-0 bg-black/30" />
                <div className="relative z-10 h-full flex items-center justify-center">
                  <div className="w-32 h-32 border-2 border-white/20 rounded-full flex items-center justify-center backdrop-blur-sm bg-white/10">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-t-2 border-white rounded-full"
                    />
                  </div>
                </div>
              </div>

              {/* Right Side - Content */}
              <div className="relative flex flex-col justify-center px-12 lg:px-16 bg-black">
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="space-y-8"
                >
                  <motion.h1 
                    className="font-luxury text-6xl lg:text-7xl font-bold text-white tracking-wider"
                  >
                    {processes[currentIndex].title}
                  </motion.h1>
                  
                  <motion.p 
                    className="text-2xl lg:text-3xl text-white/80 font-light italic tracking-wide"
                  >
                    {processes[currentIndex].subtitle}
                  </motion.p>
                  
                  <motion.p 
                    className="text-white/60 text-lg leading-relaxed max-w-md"
                  >
                    {processes[currentIndex].description}
                  </motion.p>

               
                </motion.div>

                {/* Navigation Arrows - Bottom Right */}
                <div className="absolute bottom-8 right-8 flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={prevProcess}
                    className="w-12 h-12 border border-white/30 rounded-full flex items-center justify-center hover:border-white/60 hover:bg-white/10 transition-all duration-300"
                  >
                    <ArrowLeft className="w-5 h-5 text-white" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={nextProcess}
                    className="w-12 h-12 border border-white/30 rounded-full flex items-center justify-center hover:border-white/60 hover:bg-white/10 transition-all duration-300"
                  >
                    <ArrowRight className="w-5 h-5 text-white" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
