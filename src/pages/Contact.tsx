
import Navigation from "@/components/Navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, Instagram, Facebook, MessageCircle } from "lucide-react";

const ContactCard = ({ 
  icon: Icon, 
  title, 
  description, 
  buttonText, 
  delay,
  onClick
}: {
  icon: any;
  title: string;
  description: string;
  buttonText: string;
  delay: number;
  onClick?: () => void;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    className="bg-white/5 backdrop-blur-lg rounded-xl p-8 border border-white/10 hover:border-luxury-accent/30 transition-all duration-300 group cursor-pointer"
    onClick={onClick}
  >
  
    <div className="flex flex-col items-center text-center h-full">
      <div className="w-16 h-16 bg-luxury-accent/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-luxury-accent/20 transition-colors">
        <Icon className="w-8 h-8 text-luxury-accent" />
      </div>
      
      <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
      <p className="text-white/70 leading-relaxed mb-6 flex-grow">{description}</p>
      
      <Button className="luxury-button-primary w-full group-hover:scale-105 transition-transform">
        {buttonText}
      </Button>
    </div>
  </motion.div>
);

const Contact = () => {
  const handlePhoneCall = () => {
    window.open('tel:07823581412');
  };

  const handleInstagram = () => {
    window.open('https://instagram.com/carhluxecarcare', '_blank');
  };

  const handleFacebook = () => {
    window.open('https://facebook.com/carhluxecarcare', '_blank');
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/4407823581412', '_blank');
  };

  return (
    <div className="min-h-screen luxury-gradient">
      <Navigation />
      
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-6xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <p className="text-luxury-accent text-sm font-medium tracking-[0.2em] uppercase mb-4">
              Contact Us
            </p>
            <h1 className="font-luxury text-5xl md:text-6xl font-bold text-white mb-6 tracking-wider">
              GET IN TOUCH
            </h1>
            <h2 className="font-luxury text-4xl md:text-5xl font-bold text-white mb-8 tracking-wider">
              WITH OUR <span className="text-luxury-accent">TEAM</span>
            </h2>
            <div className="w-24 h-1 bg-luxury-accent mx-auto mb-8"></div>
            
            <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
              Ready to give your vehicle the luxury treatment it deserves? Contact us through any of the channels below 
              and let's schedule your premium car care service today.
            </p>
          </motion.div>

          {/* Contact Options Grid - 2x2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <ContactCard
              icon={Phone}
              title="Phone Call"
              description="Speak directly with our team for immediate assistance and booking inquiries."
              buttonText="Call 07823581412"
              delay={0.2}
              onClick={handlePhoneCall}
            />
            
            <ContactCard
              icon={Instagram}
              title="Instagram"
              description="Follow us for before & after photos and the latest updates from Carhluxe."
              buttonText="@carhluxecarcare"
              delay={0.3}
              onClick={handleInstagram}
            />
            
            <ContactCard
              icon={Facebook}
              title="Facebook"
              description="Connect with us on Facebook for community updates and customer reviews."
              buttonText="carhluxecarcare"
              delay={0.4}
              onClick={handleFacebook}
            />
            
            <ContactCard
              icon={MessageCircle}
              title="WhatsApp"
              description="Quick and easy messaging for instant quotes and scheduling convenience."
              buttonText="Message on WhatsApp"
              delay={0.5}
              onClick={handleWhatsApp}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
