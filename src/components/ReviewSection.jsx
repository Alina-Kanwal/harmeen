"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

export default function ReviewSection() {
  const reviews = [
    {
      name: "Ali Raza",
      role: "Food Critic",
      text: "An absolutely stunning experience. The ambiance makes you feel like royalty, and the food is just out of this world.",
      rating: 5
    },
    {
      name: "Sarah Ahmed",
      role: "Local Guide",
      text: "Best dining spot in town! The Harmain Special Karahi is a must-try. The service is impeccable and the green tree aesthetic is so relaxing.",
      rating: 5
    },
    {
      name: "Usman Khan",
      role: "Regular Customer",
      text: "From the moment you walk in, the luxury is evident. The steaks are perfectly cooked and the staff goes above and beyond.",
      rating: 5
    },
    {
      name: "Ayesha Malik",
      role: "Luxury Blogger",
      text: "A perfect blend of elegant aesthetics and culinary mastery. Every dish is a work of art, and the hospitality is second to none.",
      rating: 5
    },
    {
      name: "Faisal Qureshi",
      role: "Connoisseur",
      text: "Exceptional presentation and rich authentic flavors. The dessert platter is absolute heaven. Highly recommended for family gatherings!",
      rating: 5
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef(null);

  // Touch Swipe States
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  // Minimum swipe distance in pixels
  const minSwipeDistance = 50;

  // Adapt to window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleCards(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = reviews.length - visibleCards;

  // Handle slide index bounds on resize
  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(Math.max(0, maxIndex));
    }
  }, [visibleCards, currentIndex, maxIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  // Autoplay
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      nextSlide();
    }, 4500);

    return () => clearInterval(timer);
  }, [currentIndex, maxIndex, isPaused]);

  // Touch Swipe Handlers
  const onTouchStart = (e) => {
    setIsPaused(true);
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
    // Resume autoplay after action
    setTimeout(() => setIsPaused(false), 2000);
  };

  return (
    <section className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute left-0 bottom-0 w-1/3 h-1/2 bg-brand-gold/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute right-0 top-0 w-1/3 h-1/2 bg-brand-green/10 blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <span className="text-brand-gold uppercase tracking-widest text-sm font-semibold block mb-2">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-light">What Our Guests Say</h2>
          </div>

          {/* Slider Arrow Controls */}
          <div className="flex gap-4 mt-6 md:mt-0">
            <button
              onClick={prevSlide}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="p-3 border border-brand-gold/20 rounded-full hover:bg-brand-gold hover:text-brand-dark text-brand-gold transition-all duration-300 group cursor-pointer"
              aria-label="Previous Review"
            >
              <ChevronLeft size={20} className="group-hover:scale-110 transition-transform" />
            </button>
            <button
              onClick={nextSlide}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="p-3 border border-brand-gold/20 rounded-full hover:bg-brand-gold hover:text-brand-dark text-brand-gold transition-all duration-300 group cursor-pointer"
              aria-label="Next Review"
            >
              <ChevronRight size={20} className="group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>

        {/* Carousel Viewport Wrapper */}
        <div
          className="overflow-hidden py-4 cursor-grab active:cursor-grabbing"
          ref={containerRef}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <motion.div
            className="flex gap-8"
            animate={{
              x: `calc(-${currentIndex * (100 / visibleCards)}% - ${currentIndex * (32 / visibleCards)}px)`
            }}
            transition={{ type: "spring", stiffness: 90, damping: 18 }}
          >
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                className="glass-panel p-8 relative rounded-sm flex flex-col justify-between flex-shrink-0 transition-all duration-500 group select-none"
                style={{
                  width: `calc(${100 / visibleCards}% - ${((visibleCards - 1) * 32) / visibleCards}px)`
                }}
                whileHover={{ y: -8, borderColor: "rgba(212, 175, 55, 0.4)" }}
              >
                <div>
                  <div className="flex gap-1 text-brand-gold mb-6">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-brand-light/80 italic mb-8 leading-relaxed">
                    "{review.text}"
                  </p>
                </div>
                <div className="mt-auto pt-6 border-t border-brand-gold/10">
                  <h4 className="font-serif text-brand-light text-lg transition-colors group-hover:text-brand-gold duration-300">{review.name}</h4>
                  <span className="text-brand-gold text-xs uppercase tracking-widest">{review.role}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Navigation Indicator Dots */}
        <div className="flex justify-center gap-2.5 mt-10">
          {[...Array(maxIndex + 1)].map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                currentIndex === index ? "w-8 bg-brand-gold" : "w-2 bg-brand-gold/20 hover:bg-brand-gold/40"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
