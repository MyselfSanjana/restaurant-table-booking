import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext.js';
import { Navbar } from './components/Navbar.js';
import { Hero } from './components/Hero.js';
import { About } from './components/About.js';
import { MenuSection } from './components/MenuSection.js';
import { GallerySection } from './components/GallerySection.js';
import { ReservationSection } from './components/ReservationSection.js';
import { MyReservations } from './components/MyReservations.js';
import { ContactSection } from './components/ContactSection.js';
import { Footer } from './components/Footer.js';
import { AuthModal } from './components/AuthModal.js';

export function RestaurantApp() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [showMyReservationsPage, setShowMyReservationsPage] = useState<boolean>(false);

  // Synchronize scroll spy for active section
  useEffect(() => {
    if (showMyReservationsPage) {
      setActiveSection('my-reservations');
      return;
    }

    const sections = ['home', 'about', 'menu', 'gallery', 'reservation', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showMyReservationsPage]);

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'my-reservations') {
      setShowMyReservationsPage(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('my-reservations');
      return;
    }

    // Normal section navigation
    setShowMyReservationsPage(false);
    setActiveSection(sectionId);

    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const scrollToTarget = () => {
      const element = document.getElementById(sectionId);
      if (element) {
        const headerOffset = 70;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
          top: offsetPosition >= 0 ? offsetPosition : 0,
          behavior: 'smooth'
        });
      }
    };

    // Immediate attempt + requestAnimationFrame fallback if switching views
    setTimeout(scrollToTarget, 30);
    setTimeout(scrollToTarget, 150);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#1E293B] selection:bg-[#133260] selection:text-[#FAF7F0] flex flex-col font-sans">
      {/* Top Navbar + Side Menu Drawer */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {showMyReservationsPage ? (
          <MyReservations
            onReserveNew={() => handleNavigate('reservation')}
          />
        ) : (
          <>
            {/* 1. Hero Section */}
            <Hero
              onReserveClick={() => handleNavigate('reservation')}
              onMenuClick={() => handleNavigate('menu')}
            />

            {/* 2. About Section */}
            <About />

            {/* 3. Menu Section */}
            <MenuSection
              onReserveClick={() => handleNavigate('reservation')}
            />

            {/* 4. Gallery Section */}
            <GallerySection />

            {/* 5. Reservation Engine Section */}
            <ReservationSection
              onViewMyReservations={() => handleNavigate('my-reservations')}
              onBackToHome={() => handleNavigate('home')}
            />

            {/* 6. Contact Section */}
            <ContactSection />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Authentication Modal */}
      <AuthModal />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <RestaurantApp />
    </AuthProvider>
  );
}
