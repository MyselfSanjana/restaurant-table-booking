import React from 'react';
import { UtensilsCrossed, ArrowUp } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData.js';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F5EFE4] border-t border-[#E5DAC4] text-[#475569] text-xs relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Col 1: Brand */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 border border-[#133260]/30 bg-[#FAF7F0] flex items-center justify-center text-[#133260] shadow-sm">
                <UtensilsCrossed className="w-4 h-4" />
              </div>
              <div>
                <span className="font-serif text-2xl font-normal text-[#133260] tracking-[0.18em] block">
                  AURA DINING
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#64748B] block font-light">
                  Modern Indian Restaurant
                </span>
              </div>
            </div>
            <p className="text-[#475569] font-light text-xs leading-relaxed">
              {RESTAURANT_INFO.tagline}. Delicious Indian cuisine featuring clay tandoor specialties, rich curries, freshly baked breads, and warm hospitality in C-Scheme, Jaipur.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="font-serif text-base text-[#133260] font-bold uppercase tracking-[0.2em] mb-4">
              Explore
            </h4>
            <ul className="space-y-2">
              {[
                { name: 'Home', id: 'home' },
                { name: 'About Us', id: 'about' },
                { name: 'Menu', id: 'menu' },
                { name: 'Gallery', id: 'gallery' },
                { name: 'Reserve Table', id: 'reservation' },
                { name: 'My Bookings', id: 'my-reservations' },
                { name: 'Location & Contact', id: 'contact' }
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="text-[#475569] hover:text-[#133260] transition-all text-left cursor-pointer uppercase tracking-wider text-[11px] font-medium"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Dining Hours */}
          <div>
            <h4 className="font-serif text-base text-[#133260] font-bold uppercase tracking-[0.2em] mb-4">
              Opening Hours
            </h4>
            <div className="space-y-2 font-light text-[#475569]">
              <p><strong className="text-[#133260] font-semibold uppercase tracking-wider text-[11px] block">Mon – Fri:</strong> 12:30 PM – 3:30 PM / 7:00 PM – 11:30 PM</p>
              <p><strong className="text-[#133260] font-semibold uppercase tracking-wider text-[11px] block">Sat – Sun:</strong> 12:30 PM – 4:00 PM / 7:00 PM – 11:45 PM</p>
              <p className="text-[10px] text-[#133260] font-medium pt-1">Lunch & Dinner served daily in C-Scheme</p>
            </div>
          </div>

          {/* Col 4: Location & Contact */}
          <div>
            <h4 className="font-serif text-base text-[#133260] font-bold uppercase tracking-[0.2em] mb-4">
              Contact Us
            </h4>
            <div className="space-y-2 font-light text-[#475569]">
              <p>{RESTAURANT_INFO.address}</p>
              <p className="text-[#133260] font-semibold">{RESTAURANT_INFO.phone}</p>
              <p>{RESTAURANT_INFO.email}</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#E5DAC4] flex flex-col sm:flex-row items-center justify-between gap-4 text-[#64748B] text-[10px] uppercase tracking-widest">
          <p>© {new Date().getFullYear()} AURA DINING. MODERN INDIAN RESTAURANT. ALL RIGHTS RESERVED. C-SCHEME, JAIPUR, RAJASTHAN.</p>
          
          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="flex items-center gap-1.5 text-[#133260] hover:text-[#0E2547] font-semibold transition-colors p-2 cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#133260]" />
          </button>
        </div>
      </div>
    </footer>
  );
};
