"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";

const menuItems = [
  { id: 1, name: "Signature Grilled Kabab", description: "Tender, juicy, and perfectly spiced, slow-grilled over charcoal.", price: 1450, image: "/images/menu1.jpg", category: "BBQ" },
  { id: 2, name: "Harmeen Special Karahi", description: "Authentic traditional karahi made with premium ingredients and fresh spices.", price: 2200, image: "/images/menu2.jpg", category: "Mains" },
  { id: 3, name: "Sizzling Steak Platter", description: "Premium cut beef steak served with seasonal veggies and mashed potatoes.", price: 3500, image: "/images/menu3.jpg", category: "Mains" },
  { id: 4, name: "Crispy Fried Prawns", description: "Golden fried prawns served with our signature zesty dipping sauce.", price: 1800, image: "/images/menu4.jpg", category: "Starters" },
  { id: 5, name: "Royal Mocktail Delight", description: "A refreshing blend of tropical fruits with a hint of mint.", price: 650, image: "/images/menu5.jpg", category: "Drinks" },
];

export default function MenuSection() {
  const { addToCart } = useCart();

  return (
    <section id="menu" className="py-24 bg-[#0d0d0d] relative">
      <div className="container mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="h-[1px] w-12 bg-brand-gold"></div>
            <span className="text-brand-gold uppercase tracking-widest text-sm font-semibold">Discover</span>
            <div className="h-[1px] w-12 bg-brand-gold"></div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-serif text-brand-light mb-6"
          >
            Our Culinary Masterpieces
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-brand-light/60 font-light"
          >
            Explore a symphony of flavors crafted by our expert chefs. Each dish is a testament to our dedication to quality and taste.
          </motion.p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group bg-brand-dark border border-white/5 hover:border-brand-gold/30 transition-colors duration-500 rounded-sm overflow-hidden flex flex-col"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
                <div className="absolute top-4 left-4 bg-brand-dark/80 backdrop-blur text-brand-gold text-xs px-3 py-1 uppercase tracking-wider font-semibold">
                  {item.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-serif text-brand-light group-hover:text-brand-gold transition-colors pr-4">
                    {item.name}
                  </h3>
                  <span className="text-brand-gold font-bold whitespace-nowrap">Rs. {item.price}</span>
                </div>
                <p className="text-brand-light/50 text-sm mb-6 flex-1 line-clamp-2">
                  {item.description}
                </p>
                
                <button 
                  onClick={() => addToCart(item)}
                  className="w-full py-3 flex items-center justify-center gap-2 border border-brand-light/10 hover:border-brand-gold text-brand-light hover:text-brand-gold hover:bg-brand-gold/5 transition-all uppercase tracking-wider text-sm font-semibold"
                >
                  <Plus size={16} /> Add to Order
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
