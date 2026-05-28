"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Video */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 z-0 bg-black flex items-center justify-center"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          src="/videos/home_video.mp4"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
        ></video>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/95 via-brand-dark/50 to-brand-dark"></div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-brand-gold font-sans tracking-[0.2em] text-sm md:text-lg mb-6 uppercase"
        >
          Welcome to the Premium Experience
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-brand-light mb-8 leading-tight"
        >
          Harmeen <br />
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-3xl md:text-5xl lg:text-6xl gold-gradient-text block mt-4"
          >
            Green Tree Restuarants
          </motion.span>
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12"
        >
          <a
            href="#menu"
            className="px-8 py-4 bg-brand-gold text-brand-dark font-semibold tracking-wider uppercase text-sm hover:bg-white transition-colors duration-300 shadow-[0_0_20px_rgba(212,175,55,0.3)]"
          >
            Order Now
          </a>
          <a
            href="#about"
            className="px-8 py-4 border border-brand-gold text-brand-light hover:bg-brand-gold/10 font-semibold tracking-wider uppercase text-sm transition-all duration-300"
          >
            Discover More
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-brand-light/50 text-xs uppercase tracking-widest mb-2">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-[1px] h-12 bg-gradient-to-b from-brand-gold to-transparent"
        />
      </motion.div>
    </section>
  );
}
