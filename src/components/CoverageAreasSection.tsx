
import { motion } from "framer-motion";

const CoverageAreasSection = () => {
  const areas = [
    "Sheffield",
    "Rotherham", 
    "Barnsley",
    "Doncaster"
  ];

  return (
    <section className="py-20 luxury-gradient relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-luxury-accent/10 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Content - Areas List */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <p className="text-luxury-accent text-sm font-medium tracking-[0.2em] uppercase mb-4">
                  SERVICE AREAS
                </p>
                <h2 className="font-luxury text-4xl md:text-5xl font-bold text-white mb-2 tracking-wider">
                  POPULAR AREAS WE
                </h2>
                <h3 className="font-luxury text-4xl md:text-5xl font-bold text-white mb-6 tracking-wider">
                  COVER
                </h3>
                <div className="w-16 h-0.5 bg-luxury-accent mb-8"></div>
              </div>

              <div className="space-y-3">
                {areas.map((area, index) => (
                  <motion.div
                    key={area}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                    className="text-white/90 text-lg font-medium py-3 px-0 hover:text-accent-color transition-all duration-300 cursor-pointer border-b border-white/10 hover:border-accent-color/30"
                  >
                    {area}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Content - Map and Description */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {/* Map Container */}
              <div className="relative glass rounded-2xl p-8 border border-white/10">
                <div className="relative rounded-xl overflow-hidden bg-white/5 backdrop-blur-sm">
                  <img 
                    src="/lovable-uploads/4ec90cf0-7acb-4c6c-af63-57c63b692489.png" 
                    alt="South Yorkshire Coverage Map" 
                    className="w-full h-auto object-contain"
                  />
                  
                  {/* Overlay gradient for better integration */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                </div>
                
                {/* Description */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="mt-8 text-center"
                >
                  <p className="text-white/80 text-lg leading-relaxed">
                    We cover all areas of South Yorkshire with our fully kitted out mobile valeting van.
                  </p>
                </motion.div>
              </div>

              {/* Floating Service Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute -top-6 -right-6 bg-[#ffffff] text-black px-6 py-3 rounded-full font-bold text-sm shadow-lg"
              >
                Mobile Service
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoverageAreasSection;
