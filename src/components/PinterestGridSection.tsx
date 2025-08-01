
import { motion } from "framer-motion";
import { Button } from "./ui/button";

const PinterestGridSection = () => {
  const gridItems = [
    {
      title: "Premium Detailing",
      description: "Experience unmatched attention to detail with our comprehensive cleaning services",
      image: "/lovable-uploads/e0163faf-6baa-4a91-8df3-084bf2f0bbc1.png",
      size: "large"
    },
    {
      title: "Luxury Care",
      description: "Your vehicle deserves the finest treatment",
      image: "lovable-uploads/car2.png",
      size: "medium"
    },
    {
      title: "Expert Service",
      description: "Professional technicians with years of experience",
      image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      size: "small"
    },
    {
      title: "Mobile Convenience",
      description: "We come to you, wherever you are",
      image: "/lovable-uploads/51c14873-9944-469b-ab26-2fe7a5047e24.png",
      size: "medium"
    },
    {
      title: "Quality Results",
      description: "Showroom finish guaranteed every time",
      image: "/lovable-uploads/car3.png",
      size: "large"
    },
    {
      title: "Advanced Protection",
      description: "Ceramic coating and paint protection",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      size: "small"
    }
  ];

  const getSizeClasses = (size: string) => {
    switch (size) {
      case 'large':
        return 'md:col-span-2 md:row-span-2 h-96';
      case 'medium':
        return 'md:col-span-1 md:row-span-2 h-80';
      case 'small':
        return 'md:col-span-1 md:row-span-1 h-48';
      default:
        return 'md:col-span-1 md:row-span-1 h-64';
    }
  };

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Shiny black background with subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"></div>
      
      {/* Subtle shine effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-luxury text-5xl md:text-6xl font-bold text-white mb-6 tracking-wider">
            Elevating Your
          </h2>
          <h3 className="font-luxury text-4xl md:text-5xl font-bold text-accent-color mb-8 tracking-wider">
            Automotive Experience
          </h3>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Discover the perfect blend of luxury, precision, and convenience with our comprehensive range of premium automotive services.
          </p>
        </motion.div>

        {/* Masonry Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12 auto-rows-min">
          {gridItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative ${getSizeClasses(item.size)} group cursor-pointer overflow-hidden rounded-2xl shadow-2xl`}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              
              {/* Gradient overlays for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/40" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <motion.h4 
                  className="font-luxury text-xl md:text-2xl font-bold mb-3 tracking-wide"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  {item.title}
                </motion.h4>
                <motion.p 
                  className="text-white/90 text-sm md:text-base leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  {item.description}
                </motion.p>
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-accent-color/0 group-hover:bg-accent-color/10 transition-all duration-500 rounded-2xl" />
              
              {/* Border shine effect */}
              <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-accent-color/30 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PinterestGridSection;
