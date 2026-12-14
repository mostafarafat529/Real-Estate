import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import SafeImage from '../common/SafeImage';

export default function PropertyGalleryLightbox({ images, title }) {
  const { isRTL } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setSelectedIndex(0);
  }, [images]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (isRTL ? (prev - 1 + images.length) % images.length : (prev + 1) % images.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (isRTL ? (prev + 1) % images.length : (prev - 1 + images.length) % images.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, images.length, isRTL]);

  const goPrev = () => setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
  const goNext = () => setSelectedIndex((prev) => (prev + 1) % images.length);

  return (
    <div>
      {/* Main Image */}
      <div className="relative aspect-[16/10] bg-[#25352D] rounded-sm overflow-hidden group">
        <SafeImage
          src={images[selectedIndex]}
          alt={`${title} - ${selectedIndex + 1}`}
          fallbackTitle={title}
          className="w-full h-full object-cover cursor-pointer transition-transform duration-500 group-hover:scale-[1.02]"
        />

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Open Lightbox"
          className="absolute inset-0 w-full h-full cursor-zoom-in"
        />

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Expand gallery"
          className="absolute bottom-4 end-4 w-10 h-10 flex items-center justify-center rounded-sm bg-[#1C2421]/80 text-white hover:bg-[#B99A65] transition-colors"
        >
          <Maximize2 className="w-4 h-4" />
        </button>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous photo"
              className="absolute top-1/2 -translate-y-1/2 start-4 w-10 h-10 flex items-center justify-center rounded-sm bg-[#1C2421]/70 text-white hover:bg-[#1C2421] transition-colors"
            >
              {isRTL ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next photo"
              className="absolute top-1/2 -translate-y-1/2 end-4 w-10 h-10 flex items-center justify-center rounded-sm bg-[#1C2421]/70 text-white hover:bg-[#1C2421] transition-colors"
            >
              {isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {images.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`aspect-[4/3] rounded-sm overflow-hidden border-2 transition-all ${
                selectedIndex === idx
                  ? 'border-[#B99A65] opacity-100'
                  : 'border-transparent opacity-65 hover:opacity-100'
              }`}
            >
              <SafeImage
                src={img}
                alt={`${title} thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#1C2421]/95 flex flex-col items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close lightbox"
              className="absolute top-5 end-5 w-11 h-11 flex items-center justify-center rounded-sm bg-white/10 text-white hover:bg-[#B99A65] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative max-w-5xl w-full aspect-[16/10] bg-black/30 rounded-sm overflow-hidden">
              <SafeImage
                src={images[selectedIndex]}
                alt={`${title} enlarged ${selectedIndex + 1}`}
                className="w-full h-full object-contain"
              />
            </div>

            {images.length > 1 && (
              <div className="mt-5 flex items-center gap-4 text-white">
                <button
                  type="button"
                  onClick={goPrev}
                  className="w-10 h-10 flex items-center justify-center rounded-sm border border-white/25 hover:bg-white/10"
                >
                  {isRTL ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                </button>
                <span className="text-sm tabular-nums">
                  {selectedIndex + 1} / {images.length}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  className="w-10 h-10 flex items-center justify-center rounded-sm border border-white/25 hover:bg-white/10"
                >
                  {isRTL ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
