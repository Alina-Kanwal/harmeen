"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

export default function CartSidebar() {
  const { cart, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, cartTotal } = useCart();
  const [isCheckout, setIsCheckout] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", address: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const { clearCart } = useCart();

  const handleOrder = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Prepare WhatsApp Message
    const orderItems = cart.map(item => `${item.quantity}x ${item.name} (Rs. ${item.price * item.quantity})`).join('\n');
    
    const message = `*New Order - Harmeen Green Tree Restuarants*\n\n*Customer Details:*\nName: ${formData.name}\nPhone: ${formData.phone}\nAddress: ${formData.address}\n\n*Order Items:*\n${orderItems}\n\n*Total Amount:* Rs. ${cartTotal}\n\n_Payment Method: Cash on Delivery_`;
    
    const whatsappUrl = `https://wa.me/03340236361?text=${encodeURIComponent(message)}`;

    // Simulate short loading for smooth transition
    setTimeout(() => {
      setIsSubmitting(false);
      setOrderSuccess(true);
      
      // Open WhatsApp in new tab
      window.open(whatsappUrl, '_blank');
      
      setTimeout(() => {
        setOrderSuccess(false);
        setIsCheckout(false);
        clearCart();
        setIsCartOpen(false);
      }, 2000);
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-brand-dark z-50 shadow-2xl border-l border-brand-gold/20 flex flex-col"
          >
            <div className="p-6 border-b border-brand-gold/20 flex justify-between items-center">
              <h2 className="text-2xl font-serif text-brand-gold">Your Order</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-brand-light hover:text-brand-gold transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-brand-light/50">
                  <ShoppingBag size={48} className="mb-4 opacity-50" />
                  <p>Your cart is empty.</p>
                </div>
              ) : orderSuccess ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 bg-brand-gold/20 text-brand-gold rounded-full flex items-center justify-center mb-6">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-3xl"
                    >
                      ✓
                    </motion.div>
                  </div>
                  <h3 className="text-2xl font-serif text-brand-gold mb-2">Order Received!</h3>
                  <p className="text-brand-light/70">
                    Thank you for ordering with Harmeen Green Tree Restuarants. We will contact you shortly.
                  </p>
                </div>
              ) : isCheckout ? (
                <motion.form
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  onSubmit={handleOrder}
                  className="space-y-4"
                >
                  <h3 className="text-xl font-serif text-brand-light mb-4">Delivery Details</h3>
                  <div>
                    <label className="block text-sm text-brand-light/70 mb-1">Full Name</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-brand-light/5 border border-brand-gold/30 rounded p-3 text-brand-light focus:border-brand-gold outline-none"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-brand-light/70 mb-1">Phone Number</label>
                    <input
                      required
                      type="tel"
                      className="w-full bg-brand-light/5 border border-brand-gold/30 rounded p-3 text-brand-light focus:border-brand-gold outline-none"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-brand-light/70 mb-1">Full Address</label>
                    <textarea
                      required
                      className="w-full bg-brand-light/5 border border-brand-gold/30 rounded p-3 text-brand-light focus:border-brand-gold outline-none h-24 resize-none"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />
                  </div>
                  <div className="p-4 bg-brand-gold/10 border border-brand-gold/20 rounded mt-4">
                    <p className="text-brand-gold font-semibold text-center uppercase tracking-wider text-sm">
                      Cash on Delivery Only
                    </p>
                  </div>
                </motion.form>
              ) : (
                <div className="space-y-6">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-4 border-b border-white/10 pb-4">
                      <div className="w-20 h-20 rounded bg-brand-light/10 overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-serif text-brand-light">{item.name}</h4>
                        <p className="text-brand-gold font-bold mt-1">Rs. {item.price}</p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-3 bg-brand-light/10 rounded px-2 py-1">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="text-brand-light hover:text-brand-gold"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="text-brand-light text-sm w-4 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="text-brand-light hover:text-brand-gold"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-400 text-xs uppercase tracking-wider hover:text-red-300"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && !orderSuccess && (
              <div className="p-6 border-t border-brand-gold/20 bg-brand-dark">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-brand-light/70 uppercase tracking-wider text-sm">Total</span>
                  <span className="text-2xl font-serif text-brand-gold">Rs. {cartTotal}</span>
                </div>
                {isCheckout ? (
                  <div className="flex gap-4">
                    <button
                      onClick={() => setIsCheckout(false)}
                      className="w-1/3 py-4 border border-brand-light/20 text-brand-light hover:bg-brand-light/10 transition-colors uppercase tracking-wider text-sm font-semibold"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleOrder}
                      disabled={isSubmitting || !formData.name || !formData.phone || !formData.address}
                      className="w-2/3 py-4 bg-[#25D366] text-white hover:bg-[#128C7E] shadow-[0_0_15px_rgba(37,211,102,0.3)] transition-all uppercase tracking-wider text-sm font-semibold disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      <FaWhatsapp size={20} />
                      {isSubmitting ? "Processing..." : "Order via WhatsApp"}
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsCheckout(true)}
                    className="w-full py-4 bg-brand-gold text-brand-dark hover:bg-white transition-colors uppercase tracking-wider text-sm font-semibold"
                  >
                    Proceed to Checkout
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
