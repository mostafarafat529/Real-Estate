import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import { useLanguage } from '../../context/LanguageContext';
import { testimonials } from '../../data/testimonials';
import SectionHeader from '../common/SectionHeader';

export default function TestimonialsSection() {
  const { lang, t, isRTL } = useLanguage();
  const swiperRef = useRef(null);

  return (
    <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#E9E2D7]/40 border-t border-[#E9E2D7]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow={t.brand}
          title={t.home.testimonialsTitle}
          subtitle={t.home.testimonialsSubtitle}
          action={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous testimonial"
                className="w-10 h-10 flex items-center justify-center rounded-sm border border-[#E9E2D7] bg-white text-[#1C2421] hover:border-[#B99A65] transition-colors"
              >
                {isRTL ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next testimonial"
                className="w-10 h-10 flex items-center justify-center rounded-sm border border-[#E9E2D7] bg-white text-[#1C2421] hover:border-[#B99A65] transition-colors"
              >
                {isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          }
        />

        <Swiper
          key={`test-${lang}`}
          dir={isRTL ? 'rtl' : 'ltr'}
          modules={[Navigation, Pagination]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          spaceBetween={24}
          slidesPerView={1}
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="dark-pagination pb-12"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id} className="h-auto">
              <blockquote className="h-full bg-white border border-[#E9E2D7] rounded-sm p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 mb-5">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-[#B99A65] text-[#B99A65]"
                      />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-[#1C2421] leading-relaxed mb-6">
                    “{item.quote[lang]}”
                  </p>
                </div>

                <footer className="pt-5 border-t border-[#E9E2D7] flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-sm bg-[#25352D] text-[#E9E2D7] flex items-center justify-center font-display text-base font-semibold shrink-0">
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <cite className="not-italic font-semibold text-sm text-[#1C2421] block truncate">
                      {item.name[lang]}
                    </cite>
                    <span className="text-xs text-[#77766F] block truncate">{item.role[lang]}</span>
                  </div>
                </footer>
              </blockquote>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
