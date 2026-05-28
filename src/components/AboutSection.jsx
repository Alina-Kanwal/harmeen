"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-green/5 blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto z-10">
              <img 
                src="/images/02.jpg" 
                alt="Restaurant Interior" 
                className="w-full h-full object-cover rounded-sm shadow-2xl"
              />
              {/* Gold frame offset */}
              <div className="absolute -inset-4 border border-brand-gold/30 -z-10 translate-x-6 translate-y-6 rounded-sm"></div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="w-full lg:w-1/2 max-w-xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] w-12 bg-brand-gold"></div>
              <span className="text-brand-gold uppercase tracking-widest text-sm font-semibold">Our Story</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-serif text-brand-light mb-8 leading-tight">
              A Culinary Journey in the Heart of Nature
            </h2>
            
            <p className="text-brand-light/70 mb-6 leading-relaxed font-light text-lg">
              Welcome to Harmeen Green Tree Restuarants, where culinary excellence meets natural tranquility. 
              Our chefs craft each dish with passion, blending traditional flavors with modern innovation to create an unforgettable dining experience.
            </p>
            
            <p className="text-brand-light/70 mb-10 leading-relaxed font-light text-lg">
              Surrounded by a serene ambiance, every moment spent here is designed to elevate your senses. From our carefully curated menu to our world-class service, we invite you to indulge in a taste of luxury.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-6 border-t border-brand-gold/20">
              <div>
                <h4 className="text-3xl font-serif text-brand-gold mb-2">10+</h4>
                <p className="text-brand-light/50 text-sm uppercase tracking-wider">Years of Excellence</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif text-brand-gold mb-2">50+</h4>
                <p className="text-brand-light/50 text-sm uppercase tracking-wider">Signature Dishes</p>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
