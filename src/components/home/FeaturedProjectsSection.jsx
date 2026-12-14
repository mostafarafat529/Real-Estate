import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { ChevronLeft, ChevronRight, ArrowUpLeft, ArrowUpRight, MapPin } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import { useLanguage } from '../../context/LanguageContext';
import { projects } from '../../data/projects';
import { formatPriceEGP } from '../../utils/formatters';
import SectionHeader from '../common/SectionHeader';
import SafeImage from '../common/SafeImage';

export default function FeaturedProjectsSection() {
  const { lang, t, isRTL } = useLanguage();
  const swiperRef = useRef(null);
  const ArrowIcon = isRTL ? ArrowUpLeft : ArrowUpRight;

  return (
    <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#F8F7F3]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow={t.projectsPage.developer}
          title={t.home.projectsTitle}
          subtitle={t.home.projectsSubtitle}
          action={
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous project"
                className="w-10 h-10 flex items-center justify-center rounded-sm border border-[#E9E2D7] bg-white text-[#1C2421] hover:border-[#B99A65] transition-colors"
              >
                {isRTL ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next project"
                className="w-10 h-10 flex items-center justify-center rounded-sm border border-[#E9E2D7] bg-white text-[#1C2421] hover:border-[#B99A65] transition-colors"
              >
                {isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-medium border border-[#25352D] text-[#25352D] hover:bg-[#25352D] hover:text-white rounded-sm transition-colors whitespace-nowrap"
              >
                <span>{t.home.viewAllProjects}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
            </div>
          }
        />

        <Swiper
          key={`feat-proj-${lang}`}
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
          }}
          className="dark-pagination pb-12"
        >
          {projects.map((project) => (
            <SwiperSlide key={project.id}>
              <article className="group bg-white border border-[#E9E2D7] rounded-sm overflow-hidden transition-colors hover:border-[#B99A65]">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#25352D]">
                  <Link to={`/projects/${project.id}`} className="block w-full h-full">
                    <SafeImage
                      src={project.images[0]}
                      alt={project.name[lang]}
                      fallbackTitle={project.name[lang]}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#1C2421]/85 via-[#1C2421]/30 to-transparent p-5 text-white flex items-end justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs text-[#E9E2D7] mb-1">
                        <MapPin className="w-3.5 h-3.5 text-[#B99A65]" />
                        <span>{project.location[lang]}</span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-white">
                        {project.name[lang]}
                      </h3>
                    </div>
                    <span className="text-xs text-[#E9E2D7] whitespace-nowrap">
                      {project.status[lang]}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#77766F] mb-3">
                    <span>
                      {t.projectsPage.developer}: <strong className="text-[#1C2421] font-medium">{project.developer[lang]}</strong>
                    </span>
                    <span className="text-[#25352D] font-semibold tabular-nums">
                      {t.projectsPage.startingFrom} {formatPriceEGP(project.startingPrice, lang)}
                    </span>
                  </div>

                  <p className="text-sm text-[#77766F] line-clamp-2 leading-relaxed mb-5">
                    {project.shortDesc[lang]}
                  </p>

                  <Link
                    to={`/projects/${project.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#25352D] hover:text-[#B99A65] transition-colors"
                  >
                    <span>{t.home.exploreProject}</span>
                    <ArrowIcon className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
