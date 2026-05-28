"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function GallerySection() {
  const images = [
    { src: "/images/01.jpg", title: "Premium Experience", desc: "A cinematic environment" },
    { src: "/images/02.jpg", title: "Luxurious Setting", desc: "For your special moments" },
    { src: "/images/03.jpg", title: "Elegant Dining", desc: "Taste the perfection" },
    { src: "/images/04.jpg", title: "Serene Ambience", desc: "Surrounded by nature" },
    { src: "/images/menu2.jpg", title: "Authentic Flavors", desc: "Rich and traditional" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section id="gallery" className="py-16 bg-brand-dark relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-brand-light mb-4"
          >
            Gallery
          </motion.h2>
          <div className="h-[1px] w-24 bg-brand-gold mx-auto mb-6"></div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-brand-light/60 font-light text-sm md:text-base"
          >
            A visual journey through our luxurious dining spaces and meticulously crafted dishes. Where ambiance meets culinary excellence.
          </motion.p>
        </div>

        {/* Carousel Container */}
        <div className="relative w-full max-w-4xl mx-auto h-[300px] md:h-[450px] rounded-sm overflow-hidden group shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          
          <AnimatePresence>
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <img 
                src={images[currentIndex].src} 
                alt={images[currentIndex].title}
                className="w-full h-full object-cover"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full flex flex-col justify-end">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  <h3 className="text-3xl md:text-5xl font-serif text-brand-gold mb-2 drop-shadow-lg">
                    {images[currentIndex].title}
                  </h3>
                  <p className="text-brand-light/90 text-sm md:text-base tracking-wider uppercase drop-shadow-md font-medium">
                    {images[currentIndex].desc}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <button 
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-black/40 hover:bg-brand-gold text-white hover:text-brand-dark rounded-full backdrop-blur transition-all opacity-0 group-hover:opacity-100 z-10"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-black/40 hover:bg-brand-gold text-white hover:text-brand-dark rounded-full backdrop-blur transition-all opacity-0 group-hover:opacity-100 z-10"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-8 right-8 flex gap-2 z-10">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  idx === currentIndex ? "w-8 bg-brand-gold" : "w-2 bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
