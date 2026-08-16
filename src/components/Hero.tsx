import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Utensils, Sparkles, Clock, MapPin, ArrowRight } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData.js';

interface HeroProps {
  onReserveClick: () => void;
  onMenuClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onReserveClick, onMenuClick }) => {
  return (
    <section id="home" className="relative min-h-[90vh] lg:min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-[#FAF7F0] text-[#1E293B]">
      {/* Background Image with Warm Ivory & Light Day Atmosphere */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="w-full h-full bg-cover bg-center opacity-15 filter saturate-110 pointer-events-none"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=2000&q=80")`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F0] via-[#FAF7F0]/90 to-[#FAF7F0]/50 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F0] via-transparent to-[#FAF7F0]/80 pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-4">
        
        {/* Left Editorial Content */}
        <div className="lg:col-span-8 space-y-6 text-left">
          
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <span className="w-8 h-[2px] bg-[#133260]" />
            <span className="text-[11px] uppercase tracking-[0.4em] text-[#133260] font-bold">
              MODERN INDIAN RESTAURANT • C-SCHEME, JAIPUR, INDIA
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-serif font-normal tracking-tight text-[#133260] leading-[1.1]"
          >
            Indian food, <br />
            <span className="italic text-[#1E427B] font-serif">made with care.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg text-[#334155] font-light leading-relaxed max-w-2xl"
          >
            Enjoy fresh, flavorful Indian dishes in the heart of C-Scheme, Jaipur. We bring together wholesome ingredients, authentic spices, and warm hospitality for an unforgettable dining experience.
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <button
              id="hero-reserve-btn"
              onClick={onReserveClick}
              className="bg-gradient-to-r from-[#133260] to-[#1E427B] hover:from-[#0E2547] hover:to-[#173562] text-[#FAF7F0] px-9 py-4 uppercase text-xs tracking-widest font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg border border-[#133260]"
            >
              <Calendar className="w-4 h-4" />
              <span>Reserve a Table</span>
            </button>

            <button
              id="hero-menu-btn"
              onClick={onMenuClick}
              className="border border-[#133260]/40 bg-[#FFFFFF] hover:bg-[#F5EFE4] hover:border-[#133260] text-[#133260] px-9 py-4 uppercase text-xs tracking-widest font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <Utensils className="w-4 h-4 text-[#133260]" />
              <span>Explore Menu</span>
            </button>
          </motion.div>

          {/* Quick Details Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="pt-10 border-t border-[#E5DAC4] flex flex-wrap items-center gap-8 text-[11px] uppercase tracking-widest text-[#475569] font-medium"
          >
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[#133260]" />
              <span>Lunch: 12:30 PM | Dinner: 7:00 PM</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#133260]" />
              <span>C-Scheme, Jaipur, Rajasthan, India</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#133260]" />
              <span>Fresh Ingredients & Authentic Spices</span>
            </div>
          </motion.div>

        </div>

        {/* Right Quick Reservation Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="lg:col-span-4 w-full bg-[#FFFFFF] border border-[#E5DAC4] p-6 sm:p-8 shadow-xl relative"
        >
          <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#E5DAC4]">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#133260] font-bold flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-[#133260]" />
              <span>Table Availability</span>
            </h4>
            <span className="text-[9px] uppercase tracking-widest text-[#133260] font-mono font-bold">Online Booking</span>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[9px] uppercase font-semibold text-[#64748B] tracking-wider block">Date</label>
                <div className="bg-[#FAF7F0] border border-[#E5DAC4] p-2.5 text-xs text-[#1E293B] font-mono font-medium">
                  Today / 2026-08-25
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[9px] uppercase font-semibold text-[#64748B] tracking-wider block">Dinner</label>
                <div className="bg-[#FAF7F0] border border-[#E5DAC4] p-2.5 text-xs text-[#1E293B] font-mono font-medium">
                  7:30 PM
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] uppercase font-semibold text-[#64748B] tracking-wider block">Party Size</label>
              <div className="flex items-center justify-between bg-[#FAF7F0] border border-[#E5DAC4] p-2.5 text-xs text-[#1E293B]">
                <span className="text-[#64748B] text-xs">Table for</span>
                <span className="font-semibold text-xs tracking-wider text-[#1E293B]">4 Guests</span>
                <span className="text-[#133260] text-[10px] tracking-wider uppercase font-mono font-bold">Courtyard</span>
              </div>
            </div>

            <div className="p-3 bg-[#F5EFE4] border border-[#E5DAC4] text-[11px] text-[#334155] leading-relaxed font-normal">
              Check real-time seating availability across our main dining room, courtyard patio, and private dining in C-Scheme, Jaipur.
            </div>

            <button
              id="hero-quick-check-btn"
              onClick={onReserveClick}
              className="w-full bg-gradient-to-r from-[#133260] to-[#1E427B] hover:from-[#0E2547] hover:to-[#173562] text-[#FAF7F0] py-3.5 uppercase text-[10px] tracking-widest font-bold mt-2 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md border border-[#133260]"
            >
              <span>Check Table Availability</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
