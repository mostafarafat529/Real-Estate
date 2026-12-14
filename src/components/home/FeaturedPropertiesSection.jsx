import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { ChevronLeft, ChevronRight, ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import { useLanguage } from '../../context/LanguageContext';
import { properties } from '../../data/properties';
import SectionHeader from '../common/SectionHeader';
import PropertyCard from '../common/PropertyCard';

export default function FeaturedPropertiesSection() {
  const { lang, t, isRTL } = useLanguage();
  const swiperRef = useRef(null);
  const featured = properties.filter((p) => p.featured);
  const ArrowIcon = isRTL ? ArrowUpLeft : ArrowUpRight;

  return (
    <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow={t.brand}
          title={t.home.featuredTitle}
          subtitle={t.home.featuredSubtitle}
          action={
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous"
                className="w-10 h-10 flex items-center justify-center rounded-sm border border-[#E9E2D7] bg-white text-[#1C2421] hover:border-[#B99A65] transition-colors"
              >
                {isRTL ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next"
                className="w-10 h-10 flex items-center justify-center rounded-sm border border-[#E9E2D7] bg-white text-[#1C2421] hover:border-[#B99A65] transition-colors"
              >
                {isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
              <Link
                to="/properties"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-medium bg-[#25352D] text-white rounded-sm hover:bg-[#1C2421] transition-colors whitespace-nowrap"
              >
                <span>{t.home.viewAllProperties}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
            </div>
          }
        />

        <Swiper
          key={`feat-props-${lang}`}
          dir={isRTL ? 'rtl' : 'ltr'}
          modules={[Navigation, Pagination]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          spaceBetween={24}
          slidesPerView={1}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="dark-pagination pb-12"
        >
          {featured.map((property, index) => (
            <SwiperSlide key={property.id} className="h-auto">
              <PropertyCard property={property} index={index} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
