"use client";

import { MapPin, Phone, Mail } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer id="contact" className="bg-brand-dark pt-24 pb-8 border-t border-brand-gold/10 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="inline-block mb-6 group">
              <img 
                src="/images/logo.jpg" 
                alt="Harmeen Green Tree Restuarants" 
                className="h-20 md:h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
              />
            </a>
            <p className="text-brand-light/60 text-sm leading-relaxed mt-6 mb-6">
              A premium dining experience surrounded by nature. Taste luxury in every bite.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/HarmainGreenTree/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-dark transition-all">
                <FaFacebook size={18} />
              </a>
              <a href="https://www.instagram.com/harmaingreentree?igsh=b2poanFwYndrMnpp" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-dark transition-all">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-dark transition-all">
                <FaTwitter size={18} />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-serif text-brand-light mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-brand-light/60 text-sm">
                <MapPin size={18} className="text-brand-gold flex-shrink-0 mt-1" />
                <span>Nazimabad Block 1, Near Urdu Bazar, Karachi</span>
              </li>
              <li className="flex items-center gap-3 text-brand-light/60 text-sm">
                <Phone size={18} className="text-brand-gold flex-shrink-0" />
                <span>0334 0236361</span>
              </li>
              <li className="flex items-center gap-3 text-brand-light/60 text-sm">
                <Mail size={18} className="text-brand-gold flex-shrink-0" />
                <span>info@harmaingreentree.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-lg font-serif text-brand-light mb-6">Opening Hours</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-brand-light/60">Mon - Thu</span>
                <span className="text-brand-gold">12:00 PM - 11:30 PM</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-brand-light/60">Fri</span>
                <span className="text-brand-gold">2:00 PM - 12:00 AM</span>
              </li>
              <li className="flex justify-between pb-2">
                <span className="text-brand-light/60">Sat - Sun</span>
                <span className="text-brand-gold">1:00 PM - 1:00 AM</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-serif text-brand-light mb-6">Newsletter</h4>
            <p className="text-brand-light/60 text-sm mb-4">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="bg-white/5 border border-white/10 p-3 text-sm text-brand-light focus:outline-none focus:border-brand-gold transition-colors"
              />
              <button className="bg-brand-gold text-brand-dark font-semibold tracking-wider uppercase text-xs py-3 hover:bg-white transition-colors">
                Subscribe
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-brand-gold/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-light/40 uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} Harmeen Green Tree Restuarants. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
