import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, UtensilsCrossed, Calendar, User, LogOut, Phone, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext.js';
import { RESTAURANT_INFO } from '../data/restaurantData.js';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, logout, openAuthModal } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'menu', label: 'Menu' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'reservation', label: 'Reserve a Table' },
    { id: 'my-reservations', label: 'My Bookings' },
    { id: 'contact', label: 'Contact & Location' }
  ];

  const handleLinkClick = (sectionId: string) => {
    setIsSideMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#E5DAC4] py-3.5 shadow-md'
            : 'bg-gradient-to-b from-[#FAF7F0] via-[#FAF7F0]/90 to-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          
          {/* Brand Logo */}
          <button
            id="brand-logo-btn"
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <div className="w-10 h-10 border border-[#133260]/30 bg-[#FFFFFF] flex items-center justify-center text-[#133260] group-hover:border-[#133260] group-hover:bg-[#133260] group-hover:text-[#FAF7F0] transition-all shadow-sm">
              <UtensilsCrossed className="w-4 h-4" />
            </div>
            <div>
              <span className="font-serif text-2xl sm:text-3xl tracking-[0.18em] uppercase text-[#133260] block leading-none transition-colors">
                Aura Dining
              </span>
              <span className="text-[9px] tracking-[0.35em] uppercase text-[#64748B] -mt-0.5 block font-medium">
                Modern Indian Restaurant • C-Scheme, Jaipur
              </span>
            </div>
          </button>

          {/* Desktop Right Quick Actions */}
          <div className="flex items-center gap-3 sm:gap-5">
            {/* Quick city tag */}
            <div className="hidden lg:flex items-center gap-2 text-[10px] tracking-widest uppercase text-[#475569] font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#133260]" />
              <span>C-Scheme, Jaipur, Rajasthan, India</span>
            </div>

            <div className="hidden lg:block h-5 w-[1px] bg-[#E5DAC4]" />

            {/* Quick Reserve Button */}
            <button
              id="header-reserve-btn"
              onClick={() => handleLinkClick('reservation')}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#133260] to-[#1E427B] hover:from-[#0E2547] hover:to-[#173562] text-[#FAF7F0] font-semibold text-xs tracking-widest uppercase transition-all shadow-md cursor-pointer border border-[#133260]"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Reserve Table</span>
            </button>

            {/* Auth Profile / Login Button */}
            {user ? (
              <div className="flex items-center gap-2.5 bg-[#FFFFFF] border border-[#E5DAC4] py-1.5 px-3 shadow-xs">
                <div className="w-6 h-6 bg-[#133260]/10 border border-[#133260]/30 flex items-center justify-center text-[#133260] text-[10px] font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="hidden md:inline text-xs text-[#1E293B] font-medium max-w-[110px] truncate">
                  {user.name}
                </span>
                <button
                  id="header-logout-btn"
                  onClick={logout}
                  title="Log out"
                  className="text-stone-500 hover:text-[#133260] transition-colors p-1"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                id="header-signin-btn"
                onClick={() => openAuthModal('login')}
                className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase bg-[#FFFFFF] hover:bg-[#F5EFE4] text-[#133260] px-4 py-2 border border-[#133260]/30 hover:border-[#133260] transition-colors cursor-pointer shadow-xs font-semibold"
              >
                <User className="w-3 h-3 text-[#133260]" />
                <span>Guest Login</span>
              </button>
            )}

            {/* Side Menu Hamburger Toggle */}
            <button
              id="hamburger-menu-btn"
              onClick={() => setIsSideMenuOpen(true)}
              aria-label="Open Navigation Menu"
              className="p-2.5 bg-[#FFFFFF] border border-[#E5DAC4] text-[#133260] hover:border-[#133260] hover:bg-[#F5EFE4] transition-all flex items-center justify-center cursor-pointer shadow-xs"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Side Menu Overlay Drawer */}
      <AnimatePresence>
        {isSideMenuOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              id="side-menu-backdrop"
              onClick={() => setIsSideMenuOpen(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-xs"
            />

            {/* Slide-out Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 240 }}
              id="side-menu-panel"
              className="absolute top-0 right-0 bottom-0 w-full max-w-sm sm:max-w-md bg-[#FAF7F0] border-l border-[#E5DAC4] shadow-2xl flex flex-col justify-between p-8 text-[#1E293B] z-10 font-sans"
            >
              {/* Header inside side drawer */}
              <div>
                <div className="flex items-center justify-between pb-8 border-b border-[#E5DAC4]">
                  <div>
                    <h1 className="text-3xl font-serif tracking-[0.18em] uppercase text-[#133260]">
                      Aura Dining
                    </h1>
                    <p className="text-[10px] tracking-[0.3em] uppercase text-[#64748B] font-semibold mt-1">
                      Modern Indian Restaurant
                    </p>
                  </div>

                  <button
                    id="close-side-menu-btn"
                    onClick={() => setIsSideMenuOpen(false)}
                    aria-label="Close navigation"
                    className="p-2 text-[#64748B] hover:text-[#133260] transition-colors cursor-pointer"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Navigation Links */}
                <nav className="mt-8 flex flex-col gap-5 uppercase text-xs tracking-[0.2em] font-medium">
                  {navLinks.map((link, idx) => {
                    const isActive = activeSection === link.id;
                    return (
                      <motion.button
                        key={link.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04 + 0.1 }}
                        id={`nav-link-${link.id}`}
                        onClick={() => handleLinkClick(link.id)}
                        className={`w-full flex items-center justify-between text-left transition-all cursor-pointer ${
                          isActive
                            ? 'text-[#133260] font-bold'
                            : 'text-[#475569] hover:text-[#133260]'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          {isActive && <span className="w-2.5 h-[2px] bg-[#133260]" />}
                          {link.label}
                        </span>
                        {isActive && (
                          <span className="text-[9px] tracking-widest text-[#133260] uppercase font-mono font-bold">Active</span>
                        )}
                      </motion.button>
                    );
                  })}
                </nav>
              </div>

              {/* Bottom Drawer Actions */}
              <div className="pt-6 border-t border-[#E5DAC4] space-y-4">
                {user ? (
                  <div className="p-4 bg-[#FFFFFF] border border-[#E5DAC4] flex items-center justify-between shadow-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#133260]/10 text-[#133260] flex items-center justify-center font-bold text-xs border border-[#133260]/30">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="text-xs">
                        <p className="font-medium text-[#1E293B]">{user.name}</p>
                        <p className="text-[#64748B] text-[11px] truncate max-w-[150px]">{user.email}</p>
                      </div>
                    </div>
                    <button
                      id="drawer-logout-btn"
                      onClick={() => {
                        logout();
                        setIsSideMenuOpen(false);
                      }}
                      className="text-[#64748B] hover:text-[#133260] text-xs p-1.5 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      id="drawer-login-btn"
                      onClick={() => {
                        setIsSideMenuOpen(false);
                        openAuthModal('login');
                      }}
                      className="py-3 px-3 bg-[#FFFFFF] border border-[#133260]/30 hover:border-[#133260] hover:bg-[#F5EFE4] text-[#133260] text-[10px] tracking-[0.2em] uppercase font-semibold transition-colors"
                    >
                      Sign In
                    </button>
                    <button
                      id="drawer-register-btn"
                      onClick={() => {
                        setIsSideMenuOpen(false);
                        openAuthModal('register');
                      }}
                      className="py-3 px-3 bg-gradient-to-r from-[#133260] to-[#1E427B] hover:from-[#0E2547] hover:to-[#173562] text-[#FAF7F0] text-[10px] tracking-[0.2em] font-semibold uppercase transition-colors border border-[#133260] shadow-sm"
                    >
                      Sign Up
                    </button>
                  </div>
                )}

                <div className="text-[10px] text-[#64748B] uppercase tracking-wider space-y-1 pt-1 font-normal">
                  <p><span className="text-[#133260] font-semibold">Lunch:</span> 12:30 PM — 3:45 PM</p>
                  <p><span className="text-[#133260] font-semibold">Dinner:</span> 7:00 PM — 11:30 PM</p>
                  <p className="pt-2 text-[#133260] font-medium">{RESTAURANT_INFO.phone} • C-Scheme, Jaipur, Rajasthan, India</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
