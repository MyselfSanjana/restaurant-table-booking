import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/restaurantData.js';
import { GalleryItem } from '../types.js';

export const GallerySection: React.FC = () => {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<string>('All');

  const categories = ['All', 'Interior', 'Ambience', 'Food'];

  const filteredGallery = selectedFilter === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedFilter);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((selectedImageIndex - 1 + filteredGallery.length) % filteredGallery.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((selectedImageIndex + 1) % filteredGallery.length);
  };

  return (
    <section id="gallery" className="py-24 bg-[#F5EFE4] text-[#1E293B] relative border-t border-[#E5DAC4] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] uppercase tracking-[0.4em] text-[#133260] font-bold block">
            Photo Gallery
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal mt-2 text-[#133260]">
            The Aura Dining Experience
          </h2>
          <p className="text-[#475569] font-light text-sm sm:text-base mt-3 max-w-xl mx-auto">
            Photos of our dining rooms, open courtyard patio, and freshly prepared Indian dishes in C-Scheme, Jaipur.
          </p>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#133260] to-transparent mx-auto mt-4" />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`gallery-filter-${cat.toLowerCase()}`}
              onClick={() => {
                setSelectedFilter(cat);
                setSelectedImageIndex(null);
              }}
              className={`px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] transition-all cursor-pointer ${
                selectedFilter === cat
                  ? 'bg-gradient-to-r from-[#133260] to-[#1E427B] text-[#FAF7F0] font-semibold shadow-md border border-[#133260]'
                  : 'bg-[#FFFFFF] text-[#475569] hover:text-[#133260] hover:bg-[#FAF7F0] border border-[#E5DAC4]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Responsive Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item: GalleryItem, index: number) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              onClick={() => setSelectedImageIndex(index)}
              className="group relative h-72 overflow-hidden cursor-pointer border border-[#E5DAC4] hover:border-[#133260] shadow-sm hover:shadow-md bg-[#FFFFFF]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 filter saturate-105"
                loading="lazy"
              />
              
              {/* Overlay with info */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E2547] via-[#0E2547]/40 to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />

              <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-[10px] uppercase tracking-widest text-[#E5DAC4] font-semibold">
                  {item.category}
                </span>
                <h3 className="font-serif text-lg font-normal text-[#FAF7F0] mt-0.5">
                  {item.title}
                </h3>
                <p className="text-[#FAF7F0] opacity-85 text-xs mt-1 line-clamp-1 font-light opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.description}
                </p>
              </div>

              {/* Zoom Icon indicator */}
              <div className="absolute top-4 right-4 p-2.5 bg-[#FFFFFF]/90 border border-[#E5DAC4] text-[#133260] opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                <Maximize2 className="w-3.5 h-3.5" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedImageIndex !== null && filteredGallery[selectedImageIndex] && (
          <div
            id="gallery-lightbox"
            onClick={() => setSelectedImageIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-md"
          >
            {/* Close Button */}
            <button
              id="close-lightbox-btn"
              onClick={() => setSelectedImageIndex(null)}
              className="absolute top-6 right-6 p-3 bg-[#FFFFFF] border border-[#E5DAC4] text-[#133260] hover:bg-[#F5EFE4] transition-colors z-20 cursor-pointer shadow-md"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev Button */}
            <button
              id="lightbox-prev-btn"
              onClick={handlePrev}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 bg-[#FFFFFF] border border-[#E5DAC4] text-[#133260] hover:bg-[#F5EFE4] transition-colors z-20 cursor-pointer shadow-md"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Next Button */}
            <button
              id="lightbox-next-btn"
              onClick={handleNext}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 bg-[#FFFFFF] border border-[#E5DAC4] text-[#133260] hover:bg-[#F5EFE4] transition-colors z-20 cursor-pointer shadow-md"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Lightbox Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[85vh] flex flex-col overflow-hidden bg-[#FAF7F0] border border-[#E5DAC4] shadow-2xl"
            >
              <div className="relative w-full h-[60vh] bg-[#1E293B] flex items-center justify-center overflow-hidden">
                <img
                  src={filteredGallery[selectedImageIndex].image}
                  alt={filteredGallery[selectedImageIndex].title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-6 bg-[#FAF7F0] border-t border-[#E5DAC4] flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#133260] font-bold">
                    {filteredGallery[selectedImageIndex].category} • {selectedImageIndex + 1} of {filteredGallery.length}
                  </span>
                  <h3 className="font-serif text-xl font-normal text-[#133260] mt-0.5">
                    {filteredGallery[selectedImageIndex].title}
                  </h3>
                  <p className="text-xs text-[#475569] font-light mt-1 max-w-xl">
                    {filteredGallery[selectedImageIndex].description}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
