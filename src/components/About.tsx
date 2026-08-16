import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Flame, CookingPot, HeartHandshake } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData.js';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#F5EFE4] text-[#1E293B] relative overflow-hidden border-t border-[#E5DAC4] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] uppercase tracking-[0.4em] text-[#133260] font-bold block">
            About Us
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal mt-2 text-[#133260]">
            Fresh Flavours, Quality Ingredients & Great Dining
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#133260] to-transparent mx-auto mt-4" />
        </div>

        {/* 2-Column Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Imagery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden border border-[#E5DAC4] bg-[#FFFFFF] shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80"
                alt="Slow-cooked Indian dal and fresh spices"
                className="w-full h-[460px] object-cover filter saturate-110 hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF]/90 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 p-5 bg-[#FFFFFF]/95 backdrop-blur-md border border-[#E5DAC4] shadow-md">
                <p className="font-serif italic text-[#133260] text-sm leading-relaxed">
                  "Good Indian cooking begins with fresh ingredients, balanced spices, and patient preparation."
                </p>
                <p className="text-[10px] text-[#133260] font-bold mt-2 uppercase tracking-widest">
                  — Chef Zorawar & The Aura Team
                </p>
              </div>
            </div>

            {/* Accent badge */}
            <div className="absolute -top-3 -right-3 hidden sm:flex items-center gap-2 bg-[#FFFFFF] border border-[#133260]/30 py-2 px-4 shadow-lg">
              <Sparkles className="w-3.5 h-3.5 text-[#133260]" />
              <span className="text-[10px] uppercase tracking-widest text-[#133260] font-bold">Fresh & Made to Order</span>
            </div>
          </motion.div>

          {/* Right Column: Story & Philosophy */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-serif text-[#133260] font-normal mb-3">
                Authentic Indian Dining in C-Scheme
              </h3>
              <p className="text-[#334155] font-light leading-relaxed text-sm sm:text-base">
                Located in C-Scheme, Jaipur, Rajasthan, India, 
                <strong className="text-[#133260] font-semibold"> Aura Dining </strong> 
                serves flavorful, freshly prepared Indian cuisine. We focus on classic Indian recipes made with quality ingredients, aromatic spices, and traditional cooking techniques.
              </p>
            </div>

            <p className="text-[#475569] font-light leading-relaxed text-sm">
              From hot tandoori breads and slow-simmered curries to tender kebabs and comforting biryanis, we strive to make every meal special. Whether you are joining us for a family dinner, an evening out with friends, or a weekend lunch, we look forward to welcoming you.
            </p>

            {/* 3 Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E5DAC4]">
              <div className="p-4 bg-[#FFFFFF] border border-[#E5DAC4] shadow-xs">
                <Flame className="w-4 h-4 text-[#133260] mb-2" />
                <h4 className="font-serif text-base text-[#133260]">Tandoor & Grills</h4>
                <p className="text-[10px] text-[#64748B] mt-1 uppercase tracking-tight">Freshly roasted over hot coals.</p>
              </div>

              <div className="p-4 bg-[#FFFFFF] border border-[#E5DAC4] shadow-xs">
                <CookingPot className="w-4 h-4 text-[#133260] mb-2" />
                <h4 className="font-serif text-base text-[#133260]">Slow-Cooked Curries</h4>
                <p className="text-[10px] text-[#64748B] mt-1 uppercase tracking-tight">Simmered patiently for deep flavour.</p>
              </div>

              <div className="p-4 bg-[#FFFFFF] border border-[#E5DAC4] shadow-xs">
                <HeartHandshake className="w-4 h-4 text-[#133260] mb-2" />
                <h4 className="font-serif text-base text-[#133260]">Warm Hospitality</h4>
                <p className="text-[10px] text-[#64748B] mt-1 uppercase tracking-tight">Attentive and friendly service.</p>
              </div>
            </div>

          </motion.div>
        </div>

        {/* Statistics Row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {RESTAURANT_INFO.stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="text-center p-6 bg-[#FFFFFF] border border-[#E5DAC4] hover:border-[#133260] transition-colors shadow-xs"
            >
              <div className="font-serif text-3xl sm:text-4xl font-normal text-[#133260]">
                {stat.value}
              </div>
              <div className="text-[11px] uppercase tracking-widest text-[#475569] mt-1.5 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
