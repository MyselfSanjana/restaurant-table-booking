import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Instagram, Facebook, Twitter } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData.js';

export const ContactSection: React.FC = () => {
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setInquiryName('');
      setInquiryEmail('');
      setInquiryMessage('');
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-[#FAF7F0] text-[#1E293B] relative border-t border-[#E5DAC4] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] uppercase tracking-[0.4em] text-[#133260] font-bold block">
            Location & Contact
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal mt-2 text-[#133260]">
            Visit Us in C-Scheme, Jaipur
          </h2>
          <p className="text-[#475569] font-light text-sm sm:text-base mt-3 max-w-xl mx-auto">
            Situated in C-Scheme, Jaipur, Rajasthan, India. Get in touch for table inquiries, private dining, or large group bookings.
          </p>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#133260] to-transparent mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Details & Opening Times */}
          <div className="space-y-8">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Address */}
              <div className="p-5 bg-[#FFFFFF] border border-[#E5DAC4] shadow-sm">
                <MapPin className="w-4 h-4 text-[#133260] mb-2" />
                <h4 className="font-serif text-base text-[#133260]">Restaurant Address</h4>
                <p className="text-xs text-[#475569] mt-1 font-light leading-relaxed">
                  {RESTAURANT_INFO.address}
                </p>
              </div>

              {/* Contact */}
              <div className="p-5 bg-[#FFFFFF] border border-[#E5DAC4] shadow-sm">
                <Phone className="w-4 h-4 text-[#133260] mb-2" />
                <h4 className="font-serif text-base text-[#133260]">Phone & Email</h4>
                <p className="text-xs text-[#475569] mt-1 font-light">
                  {RESTAURANT_INFO.phone}
                </p>
                <p className="text-xs text-[#133260] mt-0.5 font-medium">
                  {RESTAURANT_INFO.email}
                </p>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div className="p-6 bg-[#FFFFFF] border border-[#E5DAC4] shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-4 h-4 text-[#133260]" />
                <h4 className="font-serif text-xl text-[#133260]">Opening Hours</h4>
              </div>

              <div className="space-y-3 divide-y divide-[#E5DAC4]">
                {RESTAURANT_INFO.openingHours.map((item, idx) => (
                  <div key={idx} className="pt-3 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
                    <span className="font-bold text-[#133260] tracking-wider text-[11px] uppercase">{item.days}</span>
                    <div className="text-[#475569] font-light flex items-center gap-3">
                      <span>Lunch: {item.lunch}</span>
                      <span className="opacity-40">•</span>
                      <span>Dinner: {item.dinner}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Stylized Location Map Representation */}
            <div className="p-6 bg-[#FFFFFF] border border-[#E5DAC4] overflow-hidden relative shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] uppercase tracking-widest text-[#133260] font-bold">
                  C-Scheme, Jaipur Location Map
                </span>
                <span className="text-[10px] text-[#64748B] uppercase tracking-tight font-medium">Valet Parking Available</span>
              </div>
              <div className="relative h-44 overflow-hidden bg-[#FAF7F0] border border-[#E5DAC4] flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1000&q=80"
                  alt="Jaipur City map location"
                  className="w-full h-full object-cover filter brightness-95 contrast-105 opacity-60"
                />
                <div className="absolute inset-0 bg-[#FAF7F0]/40" />
                <div className="absolute flex flex-col items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-[#133260] to-[#1E427B] text-[#FAF7F0] flex items-center justify-center shadow-lg animate-bounce border border-[#133260]">
                    <MapPin className="w-5 h-5 fill-[#FAF7F0]" />
                  </div>
                  <span className="mt-2 text-[10px] uppercase tracking-widest font-bold bg-[#FFFFFF] px-3 py-1 border border-[#E5DAC4] text-[#133260] shadow-sm">
                    Aura Dining • C-Scheme, Jaipur
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Inquiries Form */}
          <div className="bg-[#FFFFFF] border border-[#E5DAC4] p-6 sm:p-8 shadow-sm">
            <h3 className="font-serif text-2xl font-normal text-[#133260] mb-2">
              Send Us a Message
            </h3>
            <p className="text-xs text-[#475569] font-light mb-6">
              Have questions about large gatherings, private dining, or customized menus in Jaipur? Reach out to our team.
            </p>

            {sent && (
              <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Thank you! Your message has been received by our Jaipur guest team.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#133260] font-semibold mb-1">Your Name</label>
                <input
                  id="inquiry-name-input"
                  type="text"
                  required
                  value={inquiryName}
                  onChange={(e) => setInquiryName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full py-3 px-4 bg-[#FAF7F0] border border-[#E5DAC4] text-xs text-[#1E293B] placeholder-stone-400 focus:outline-none focus:border-[#133260] transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#133260] font-semibold mb-1">Email Address</label>
                <input
                  id="inquiry-email-input"
                  type="email"
                  required
                  value={inquiryEmail}
                  onChange={(e) => setInquiryEmail(e.target.value)}
                  placeholder="guest@example.in"
                  className="w-full py-3 px-4 bg-[#FAF7F0] border border-[#E5DAC4] text-xs text-[#1E293B] placeholder-stone-400 focus:outline-none focus:border-[#133260] transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#133260] font-semibold mb-1">Message</label>
                <textarea
                  id="inquiry-message-input"
                  rows={4}
                  required
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  placeholder="Tell us about your inquiry, event date, party size, or specific requirements..."
                  className="w-full py-3 px-4 bg-[#FAF7F0] border border-[#E5DAC4] text-xs text-[#1E293B] placeholder-stone-400 focus:outline-none focus:border-[#133260] transition-colors resize-none"
                />
              </div>

              <button
                id="send-inquiry-btn"
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-[#133260] to-[#1E427B] hover:from-[#0E2547] hover:to-[#173562] text-[#FAF7F0] font-semibold text-xs uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer border border-[#133260]"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Message</span>
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-[#E5DAC4] flex items-center justify-between text-[#475569] text-xs">
              <span className="uppercase tracking-wider text-[10px] font-semibold text-[#133260]">Connect with Aura Dining:</span>
              <div className="flex items-center gap-3">
                <a href="#contact" aria-label="Instagram" className="p-2.5 bg-[#FAF7F0] border border-[#E5DAC4] hover:border-[#133260] text-[#133260] hover:bg-[#F5EFE4] transition-colors">
                  <Instagram className="w-3.5 h-3.5" />
                </a>
                <a href="#contact" aria-label="Facebook" className="p-2.5 bg-[#FAF7F0] border border-[#E5DAC4] hover:border-[#133260] text-[#133260] hover:bg-[#F5EFE4] transition-colors">
                  <Facebook className="w-3.5 h-3.5" />
                </a>
                <a href="#contact" aria-label="Twitter" className="p-2.5 bg-[#FAF7F0] border border-[#E5DAC4] hover:border-[#133260] text-[#133260] hover:bg-[#F5EFE4] transition-colors">
                  <Twitter className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
