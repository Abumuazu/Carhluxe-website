
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const AboutOverview = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-navy-black to-navy-black/95">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <p className="text-luxury-accent text-sm font-medium tracking-[0.2em] uppercase mb-4">
                About Carhluxe
              </p>
              <h2 className="font-luxury text-4xl md:text-5xl font-bold text-white mb-6 tracking-wider">
                PREMIUM MOBILE
              </h2>
              <h3 className="font-luxury text-3xl md:text-4xl font-bold text-white mb-8 tracking-wider">
                CAR CARE <span className="text-luxury-accent">SPECIALISTS</span>
              </h3>
              <div className="w-16 h-1 bg-luxury-accent mb-8"></div>
            </div>

            <div className="space-y-6">
              <p className="text-xl text-white/80 leading-relaxed">
                At Carhluxe car care we take pride in delivering top-tier Mobile car valeting services 
                designed to restore that showroom shine.
              </p>
              
              <p className="text-lg text-white/70 leading-relaxed">
                With a passion for detail and a commitment to customer satisfaction, we treat every 
                vehicle like it's our own. Whether it's a quick clean or a full deep valet, we've got you covered.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8">
              <div>
                <h4 className="text-3xl font-bold text-luxury-accent mb-2">500+</h4>
                <p className="text-white/70">Happy Customers</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-luxury-accent mb-2">5★</h4>
                <p className="text-white/70">Average Rating</p>
              </div>
            </div>

            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="luxury-button-primary mt-8"
              >
                BOOK NOW
              </motion.button>
            </Link>
          </motion.div>

          {/* Image - Updated to use car from process section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-xl overflow-hidden">
              <img
                src="/lovable-uploads/d6906518-8fa6-4061-845f-a373496b4d7e.png"
                alt="Professional car detailing service"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-luxury-accent/20 to-transparent"></div>
            </div>
            
            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -bottom-8 -left-8 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-6"
            >
              <h5 className="text-white font-bold text-lg mb-2">Mobile Service</h5>
              <p className="text-white/70 text-sm">We come to you, wherever you are</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutOverview;
