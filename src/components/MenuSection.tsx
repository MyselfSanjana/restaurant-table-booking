import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Leaf, Calendar } from 'lucide-react';
import { MENU_ITEMS } from '../data/restaurantData.js';
import { MenuItem } from '../types.js';

interface MenuSectionProps {
  onReserveClick: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onReserveClick }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Starters', 'Main Course', 'Breads', 'Desserts', 'Beverages'];

  const filteredItems = activeCategory === 'All'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-[#FAF7F0] text-[#1E293B] relative border-t border-[#E5DAC4] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] uppercase tracking-[0.4em] text-[#133260] font-bold block">
            Our Menu
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal mt-2 text-[#133260]">
            Fresh Indian Dishes & Specialties
          </h2>
          <p className="text-[#475569] font-light text-sm sm:text-base mt-3 max-w-xl mx-auto">
            A selection of freshly prepared starters, rich curries, clay tandoor breads, desserts, and refreshing beverages.
          </p>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#133260] to-transparent mx-auto mt-4" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`menu-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-[#133260] to-[#1E427B] text-[#FAF7F0] font-semibold shadow-md border border-[#133260]'
                  : 'bg-[#FFFFFF] text-[#475569] hover:text-[#133260] hover:bg-[#F5EFE4] border border-[#E5DAC4]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item: MenuItem) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative flex flex-col sm:flex-row bg-[#FFFFFF] border border-[#E5DAC4] hover:border-[#133260] transition-all duration-300 p-5 gap-5 shadow-sm hover:shadow-md"
              >
                {/* Dish Photo */}
                <div className="relative w-full sm:w-36 sm:h-36 shrink-0 h-48 overflow-hidden bg-[#FAF7F0] border border-[#E5DAC4]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 filter saturate-110"
                    loading="lazy"
                  />
                  {item.isChefSpecial && (
                    <div className="absolute top-2 left-2 bg-[#133260] text-[#FAF7F0] text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 flex items-center gap-1 shadow">
                      <Sparkles className="w-2.5 h-2.5" />
                      Chef Special
                    </div>
                  )}
                </div>

                {/* Dish Info */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-serif text-lg sm:text-xl font-normal text-[#1E293B] group-hover:text-[#133260] transition-colors">
                        {item.name}
                      </h3>
                      <span className="font-serif text-lg sm:text-xl text-[#133260] shrink-0 font-mono font-bold">
                        ₹{item.price}
                      </span>
                    </div>

                    <p className="text-[#475569] text-xs sm:text-sm font-light mt-1.5 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Dietary & Tag Badges */}
                  <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-[#E5DAC4]">
                    <span className="text-[10px] uppercase tracking-widest text-[#64748B] font-mono font-medium">
                      {item.category}
                    </span>
                    {item.dietary && (
                      <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider px-2 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-800 font-medium">
                        <Leaf className="w-2.5 h-2.5 text-emerald-600" />
                        {item.dietary}
                      </span>
                    )}
                    {item.tags?.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#FAF7F0] border border-[#E5DAC4] text-[#475569]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Reservation Callout */}
        <div className="mt-16 text-center bg-[#FFFFFF] border border-[#E5DAC4] p-8 max-w-2xl mx-auto shadow-md">
          <h4 className="text-2xl font-serif text-[#133260] font-normal">
            Ready to join us for a meal?
          </h4>
          <p className="text-xs sm:text-sm text-[#475569] mt-2 font-light">
            Book your table in advance for lunch or dinner at Aura Dining in C-Scheme, Jaipur.
          </p>
          <button
            id="menu-reserve-cta-btn"
            onClick={onReserveClick}
            className="mt-6 inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#133260] to-[#1E427B] hover:from-[#0E2547] hover:to-[#173562] text-[#FAF7F0] font-semibold text-xs tracking-widest uppercase transition-all shadow-md cursor-pointer border border-[#133260]"
          >
            <Calendar className="w-4 h-4" />
            <span>Reserve a Table</span>
          </button>
        </div>

      </div>
    </section>
  );
};
