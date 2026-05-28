"use client";

import { Star } from "lucide-react";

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
      text: "Best dining spot in town! The Harmeen Special Karahi is a must-try. The service is impeccable and the green tree aesthetic is so relaxing.",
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

  return (
    <section className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute left-0 bottom-0 w-1/3 h-1/2 bg-brand-gold/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute right-0 top-0 w-1/3 h-1/2 bg-brand-green/10 blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-brand-gold uppercase tracking-widest text-sm font-semibold block mb-2">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-light">What Our Guests Say</h2>
        </div>

        {/* Infinite Marquee Wrapper */}
        <div className="w-full relative overflow-hidden py-4 select-none pause-on-hover">
          {/* Gradient Masks for a premium fade effect */}
          <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#0a0a0a] to-transparent z-20 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#0a0a0a] to-transparent z-20 pointer-events-none"></div>

          {/* Marquee Track */}
          <div className="flex gap-8 animate-marquee">
            {/* First copy of testimonials */}
            {reviews.map((review, index) => (
              <div
                key={`copy1-${index}`}
                className="glass-panel p-8 rounded-sm flex flex-col justify-between w-[320px] md:w-[380px] flex-shrink-0 transition-all duration-500 hover:border-brand-gold/50 hover:-translate-y-2 group"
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
                  <h4 className="font-serif text-brand-light text-lg transition-colors group-hover:text-brand-gold duration-300">
                    {review.name}
                  </h4>
                  <span className="text-brand-gold text-xs uppercase tracking-widest">
                    {review.role}
                  </span>
                </div>
              </div>
            ))}

            {/* Second copy of testimonials for seamless wrapping */}
            {reviews.map((review, index) => (
              <div
                key={`copy2-${index}`}
                className="glass-panel p-8 rounded-sm flex flex-col justify-between w-[320px] md:w-[380px] flex-shrink-0 transition-all duration-500 hover:border-brand-gold/50 hover:-translate-y-2 group"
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
                  <h4 className="font-serif text-brand-light text-lg transition-colors group-hover:text-brand-gold duration-300">
                    {review.name}
                  </h4>
                  <span className="text-brand-gold text-xs uppercase tracking-widest">
                    {review.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
