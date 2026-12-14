import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import { ChevronLeft, ChevronRight, MapPin, ArrowDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import { useLanguage } from '../../context/LanguageContext';
import { IMAGES } from '../../utils/formatters';
import SafeImage from '../common/SafeImage';

const HERO_IMAGES = [IMAGES.villaPool, IMAGES.compoundAerial, IMAGES.northCoast];

export default function HeroSection() {
  const { lang, t, isRTL } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);

  const slides = t.hero.slides;
  const currentSlide = slides[activeIndex] || slides[0];

  return (
    <section className="relative h-[88vh] min-h-[640px] max-h-[920px] w-full overflow-hidden bg-[#1C2421]">
      <Swiper
        key={`hero-${lang}`}
        dir={isRTL ? 'rtl' : 'ltr'}
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        speed={900}
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        loop
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="w-full h-full"
      >
        {HERO_IMAGES.map((imgSrc, idx) => (
          <SwiperSlide key={imgSrc} className="relative w-full h-full">
            <SafeImage
              src={imgSrc}
              alt={slides[idx]?.headline || 'ELITE ESTATES Luxury Architecture'}
              fallbackTitle="ELITE ESTATES"
              className="w-full h-full object-cover scale-[1.02]"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Measured contrast scrim */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#1C2421]/85 via-[#1C2421]/45 to-[#1C2421]/40" />

      {/* Content Overlay */}
      <div className="absolute inset-0 z-20 flex flex-col justify-end pb-24 sm:pb-28 lg:pb-32 pt-24">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${lang}-${activeIndex}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#E9E2D7] mb-4">
                  <MapPin className="w-4 h-4 text-[#B99A65] shrink-0" />
                  <span>{currentSlide.location}</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.15] mb-5">
                  {currentSlide.headline}
                </h1>

                <p className="text-base sm:text-lg text-[#E9E2D7]/90 leading-relaxed max-w-2xl mb-8">
                  {currentSlide.subtext}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/properties"
                className="px-7 py-3.5 bg-[#B99A65] hover:bg-[#a68753] text-white text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                {t.hero.exploreBtn}
              </Link>
              <Link
                to="/projects"
                className="px-7 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                {t.hero.projectsBtn}
              </Link>
            </div>
          </div>

          {/* Bottom Controls Bar */}
          <div className="mt-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              {HERO_IMAGES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => swiperRef.current?.slideToLoop(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-1.5 rounded-sm transition-all duration-300 ${
                    activeIndex === idx ? 'w-10 bg-[#B99A65]' : 'w-4 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <a
                href="#search-panel"
                className="hidden md:inline-flex items-center gap-2 text-xs text-[#E9E2D7]/80 hover:text-white transition-colors me-4"
              >
                <span>{t.hero.scrollDown}</span>
                <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#B99A65]" />
              </a>

              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous slide"
                className="w-10 h-10 flex items-center justify-center rounded-sm border border-white/30 text-white hover:bg-white/15 transition-colors"
              >
                {isRTL ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next slide"
                className="w-10 h-10 flex items-center justify-center rounded-sm border border-white/30 text-white hover:bg-white/15 transition-colors"
              >
                {isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
