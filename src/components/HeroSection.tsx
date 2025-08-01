import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const slides = [
    {
      title: "REVIVE YOUR RIDE",
      subtitle: "LIKE NEW AGAIN",
      description:
        "Experience the ultimate in pampering for your vehicle. Our elite valeting service brings luxury, convenience, and attention to detail right to your driveway.",
      videoID: "JIWxbB7l_vE",
      start: 12,
    },
    {
      title: "FIRST‑CLASS",
      subtitle: "TREATMENT",
      description:
        "Because your car deserves unwavering excellence with luxury‑grade products and white‑glove convenience.",
      videoID: "JIWxbB7l_vE",
      start: 45,
    },
    {
      title: "PERFECTION",
      subtitle: "STEP BY STEP",
      description:
        "From personalized consultation to final inspection, every detail is treated with exacting care.",
      videoID: "tUjIwYeVlQc",
      start: 13,
    },
  ];

  // rotate slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setIframeLoaded(false); // reset for next slide
    }, 10000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // preconnect YouTube domains
  useEffect(() => {
    [
      "https://www.youtube.com",
      "https://www.youtube-nocookie.com",
      "https://s.ytimg.com",
    ].forEach((href) => {
      const link = document.createElement("link");
      link.rel = "preconnect";
      link.href = href;
      document.head.appendChild(link);
    });
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIframeLoaded(false);
  };
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIframeLoaded(false);
  };

  // build our YouTube params
  const params = [
    "autoplay=1",
    "loop=1",
    `playlist=${slides[currentSlide].videoID}`,
    "mute=1",
    "controls=0",
    "modestbranding=1",
    "rel=0",
    "showinfo=0",
    "iv_load_policy=3",
    `start=${slides[currentSlide].start}`,
  ].join("&");

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="w-full h-full"
          >
            {/* iframe is always in the DOM so buffering starts immediately */}
            <iframe
              src={`https://www.youtube.com/embed/${slides[currentSlide].videoID}?${params}`}
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen={false}
              onLoad={() => setIframeLoaded(true)}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                iframeLoaded ? "opacity-100" : "opacity-0"
              }`}
            />

            {/* full-cover dark poster hides any spinner */}
            {!iframeLoaded && <div className="absolute inset-0 bg-black" />}

            {/* your 40% overlay tint */}
            <div className="absolute inset-0 bg-black/40"></div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Content overlay */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.8 }}
              >
                <motion.p
                  className="text-accent-color text-sm font-medium tracking-[0.2em] uppercase mb-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  CARHLUXE LUXURY VALETING
                </motion.p>

                <motion.h1
                  className="font-luxury text-5xl md:text-7xl font-bold text-white mb-4 tracking-wider leading-none"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {slides[currentSlide].title}
                </motion.h1>

                <motion.h2
                  className="font-luxury text-4xl md:text-6xl font-bold text-white mb-6 tracking-wider leading-none"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  {slides[currentSlide].subtitle}
                </motion.h2>

                <motion.p
                  className="text-xl md:text-2xl text-white/90 mb-8 font-light tracking-wide max-w-3xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  {slides[currentSlide].description}
                </motion.p>

                <motion.div
                  className="flex flex-col sm:flex-row gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <Link to="/contact">
                    <Button className="bg-[#ffffff] hover:bg-[#ffffff] text-black font-medium px-8 py-3 text-lg rounded-full transition-all duration-300 transform hover:scale-105">
                      Book Your Appointment
                    </Button>
                  </Link>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Prev/Next */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 z-20">
        <button
          onClick={prevSlide}
          className="w-12 h-12 border border-white/30 hover:border-white/60 hover:bg-white/10 transition-all duration-300 flex items-center justify-center"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
      </div>
      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20">
        <button
          onClick={nextSlide}
          className="w-12 h-12 border border-white/30 hover:border-white/60 hover:bg-white/10 transition-all duration-300 flex items-center justify-center"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Progress bars */}
      <div className="absolute bottom-8 left-6 flex gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentSlide(index);
              setIframeLoaded(false);
            }}
            className={`h-0.5 transition-all duration-500 ${
              index === currentSlide
                ? "w-16 bg-accent-color"
                : "w-8 bg-white/30"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
