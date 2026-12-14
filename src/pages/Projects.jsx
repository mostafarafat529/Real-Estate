import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { ArrowUpLeft, ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import { useLanguage } from '../context/LanguageContext';
import { projects } from '../data/projects';
import { formatPriceEGP } from '../utils/formatters';
import SafeImage from '../components/common/SafeImage';

export default function Projects() {
  const { lang, t, isRTL } = useLanguage();
  const [regionFilter, setRegionFilter] = useState('all');
  const swiperRef = useRef(null);
  const ArrowIcon = isRTL ? ArrowUpLeft : ArrowUpRight;

  const regionTabs = [
    { id: 'all', ar: 'كل المناطق', en: 'All Regions' },
    { id: 'east-cairo', ar: 'شرق القاهرة', en: 'East Cairo' },
    { id: 'west-cairo', ar: 'غرب القاهرة', en: 'West Cairo' },
    { id: 'new-capital', ar: 'العاصمة والمستقبل', en: 'New Capital & Mostakbal' },
    { id: 'coastal', ar: 'الساحل والسخنة', en: 'North Coast & Sokhna' },
  ];

  const filteredProjects = useMemo(() => {
    if (regionFilter === 'all') return projects;
    return projects.filter((p) => p.regionKey === regionFilter);
  }, [regionFilter]);

  return (
    <div className="pt-20 bg-[#F8F7F3] min-h-screen">
      {/* Header */}
      <section className="bg-[#25352D] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#1C2421]">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-medium text-[#B99A65] tracking-wider block mb-3">
            {t.brand}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-3">
            {t.projectsPage.title}
          </h1>
          <p className="text-sm sm:text-base text-[#E9E2D7]/85 max-w-2xl">
            {t.projectsPage.subtitle}
          </p>
        </div>
      </section>

      {/* Featured Projects Slider */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="relative">
          <Swiper
            key={`proj-hero-${lang}`}
            dir={isRTL ? 'rtl' : 'ltr'}
            modules={[Autoplay, Navigation, Pagination]}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            className="rounded-sm overflow-hidden border border-[#E9E2D7]"
          >
            {projects.slice(0, 4).map((proj) => (
              <SwiperSlide key={proj.id}>
                <div className="relative aspect-[16/9] max-h-[520px] w-full bg-[#1C2421]">
                  <SafeImage
                    src={proj.images[0]}
                    alt={proj.name[lang]}
                    fallbackTitle={proj.name[lang]}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C2421]/90 via-[#1C2421]/35 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6 sm:p-10 text-white flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="max-w-2xl">
                      <div className="inline-flex items-center gap-1.5 text-xs text-[#E9E2D7] mb-2">
                        <MapPin className="w-3.5 h-3.5 text-[#B99A65]" />
                        <span>{proj.location[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{proj.status[lang]}</span>
                      </div>
                      <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white mb-2">
                        {proj.name[lang]}
                      </h2>
                      <p className="text-sm text-[#E9E2D7]/85 line-clamp-2">
                        {proj.shortDesc[lang]}
                      </p>
                    </div>
                    <Link
                      to={`/projects/${proj.id}`}
                      className="px-6 py-3 bg-[#B99A65] hover:bg-[#a68753] text-white text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
                    >
                      {t.projectsPage.exploreDetails}
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous featured project"
            className="hidden sm:flex absolute top-1/2 -translate-y-1/2 start-4 z-10 w-10 h-10 items-center justify-center rounded-sm bg-[#1C2421]/75 text-white hover:bg-[#B99A65] transition-colors"
          >
            {isRTL ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next featured project"
            className="hidden sm:flex absolute top-1/2 -translate-y-1/2 end-4 z-10 w-10 h-10 items-center justify-center rounded-sm bg-[#1C2421]/75 text-white hover:bg-[#B99A65] transition-colors"
          >
            {isRTL ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
          </button>
        </div>
      </section>

      {/* Filter Tabs + Projects Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-[#E9E2D7]">
          {regionTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setRegionFilter(tab.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap ${
                regionFilter === tab.id
                  ? 'bg-[#25352D] text-white'
                  : 'bg-white border border-[#E9E2D7] text-[#1C2421] hover:border-[#B99A65]'
              }`}
            >
              {tab[lang]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group bg-white border border-[#E9E2D7] rounded-sm overflow-hidden flex flex-col justify-between transition-colors hover:border-[#B99A65]"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-[#25352D]">
                  <Link to={`/projects/${project.id}`} className="block w-full h-full">
                    <SafeImage
                      src={project.images[0]}
                      alt={project.name[lang]}
                      fallbackTitle={project.name[lang]}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#1C2421]/80 to-transparent px-4 py-3 text-xs text-white flex items-center justify-between">
                    <span>{project.status[lang]}</span>
                    <span className="tabular-nums">{project.areaAcres[lang]}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-1.5 text-xs text-[#77766F] mb-2">
                    <MapPin className="w-3.5 h-3.5 text-[#B99A65] shrink-0" />
                    <span className="truncate">{project.location[lang]}</span>
                  </div>

                  <Link to={`/projects/${project.id}`}>
                    <h3 className="font-display text-2xl font-semibold text-[#1C2421] group-hover:text-[#25352D] mb-2">
                      {project.name[lang]}
                    </h3>
                  </Link>

                  <div className="text-xs text-[#77766F] mb-3">
                    {t.projectsPage.developer}: <strong className="text-[#1C2421] font-medium">{project.developer[lang]}</strong>
                  </div>

                  <p className="text-sm text-[#77766F] leading-relaxed line-clamp-3">
                    {project.shortDesc[lang]}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-[#E9E2D7] flex items-center justify-between gap-3">
                <div>
                  <span className="block text-[11px] text-[#77766F]">{t.projectsPage.startingFrom}</span>
                  <span className="text-base font-semibold text-[#25352D] tabular-nums">
                    {formatPriceEGP(project.startingPrice, lang)}
                  </span>
                </div>

                <Link
                  to={`/projects/${project.id}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#F8F7F3] hover:bg-[#25352D] text-[#1C2421] hover:text-white border border-[#E9E2D7] rounded-sm text-xs font-medium transition-colors whitespace-nowrap"
                >
                  <span>{t.projectsPage.exploreDetails}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
