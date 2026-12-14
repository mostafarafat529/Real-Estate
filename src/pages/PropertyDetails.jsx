import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  Check,
  Heart,
  MapPin,
  Maximize2,
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { useLanguage } from '../context/LanguageContext';
import { useFavorites } from '../context/FavoritesContext';
import { LOCATIONS, PROPERTY_TYPES, properties } from '../data/properties';
import { formatArea, formatNumber, formatPriceEGP } from '../utils/formatters';
import PropertyGalleryLightbox from '../components/properties/PropertyGalleryLightbox';
import DistrictLocationVisual from '../components/properties/DistrictLocationVisual';
import ViewingRequestForm from '../components/forms/ViewingRequestForm';
import PropertyCard from '../components/common/PropertyCard';

export default function PropertyDetails() {
  const { id } = useParams();
  const { lang, t, isRTL } = useLanguage();
  const { isFavorite, toggleFavorite } = useFavorites();

  const property = properties.find((p) => p.id === id);

  if (!property) {
    return (
      <div className="pt-32 pb-24 px-4 text-center max-w-xl mx-auto">
        <h1 className="font-display text-3xl font-semibold text-[#1C2421] mb-3">
          {t.notFound.title}
        </h1>
        <p className="text-sm text-[#77766F] mb-6">{t.notFound.desc}</p>
        <Link
          to="/properties"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#25352D] text-white text-sm font-medium rounded-sm"
        >
          {t.property.backToProperties}
        </Link>
      </div>
    );
  }

  const saved = isFavorite(property.id);
  const locationObj = LOCATIONS.find((l) => l.id === property.locationId);
  const typeObj = PROPERTY_TYPES.find((pt) => pt.id === property.typeId);
  const locationName = locationObj ? locationObj[lang] : '';
  const typeName = typeObj ? typeObj[lang] : '';
  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  const similarProperties = properties
    .filter((p) => p.id !== property.id && (p.locationId === property.locationId || p.typeId === property.typeId))
    .slice(0, 6);

  return (
    <div className="pt-24 pb-20 bg-[#F8F7F3] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb & Back */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <nav className="flex items-center gap-2 text-xs text-[#77766F]">
            <Link to="/" className="hover:text-[#B99A65]">
              {t.propertiesPage.breadcrumbsHome}
            </Link>
            <span>/</span>
            <Link to="/properties" className="hover:text-[#B99A65]">
              {t.propertiesPage.breadcrumbsCurrent}
            </Link>
            <span>/</span>
            <span className="text-[#1C2421] truncate max-w-[220px]">{property.title[lang]}</span>
          </nav>

          <Link
            to="/properties"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#25352D] hover:text-[#B99A65] transition-colors"
          >
            <BackIcon className="w-4 h-4" />
            <span>{t.property.backToProperties}</span>
          </Link>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Content Column */}
          <div className="lg:col-span-8 space-y-8">
            <PropertyGalleryLightbox images={property.images} title={property.title[lang]} />

            {/* Header Info */}
            <div className="bg-white border border-[#E9E2D7] rounded-sm p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#77766F]">
                  <span className="font-medium text-[#25352D]">{typeName}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {property.purpose === 'rent' ? t.property.rentLabel : t.property.saleLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{property.status[lang]}</span>
                </div>

                <button
                  type="button"
                  onClick={() => toggleFavorite(property.id)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#E9E2D7] hover:border-[#B99A65] rounded-sm text-xs font-medium text-[#1C2421] transition-colors"
                >
                  <Heart
                    className={`w-4 h-4 ${saved ? 'fill-[#B99A65] text-[#B99A65]' : ''}`}
                  />
                  <span>{saved ? t.property.removeFav : t.property.saveFav}</span>
                </button>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#1C2421] leading-snug mb-3">
                {property.title[lang]}
              </h1>

              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E9E2D7]">
                <div className="inline-flex items-center gap-1.5 text-sm text-[#77766F]">
                  <MapPin className="w-4 h-4 text-[#B99A65]" />
                  <span>{locationName}</span>
                </div>
                <div className="text-2xl sm:text-3xl font-semibold text-[#25352D] tabular-nums">
                  {formatPriceEGP(property.price, lang, property.purpose)}
                </div>
              </div>

              {/* Specifications Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                {property.bedrooms > 0 && (
                  <div className="p-4 bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm">
                    <BedDouble className="w-5 h-5 text-[#B99A65] mb-2" />
                    <div className="text-lg font-semibold text-[#1C2421] tabular-nums">
                      {formatNumber(property.bedrooms, lang)}
                    </div>
                    <div className="text-xs text-[#77766F]">{t.property.bedrooms}</div>
                  </div>
                )}

                <div className="p-4 bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm">
                  <Bath className="w-5 h-5 text-[#B99A65] mb-2" />
                  <div className="text-lg font-semibold text-[#1C2421] tabular-nums">
                    {formatNumber(property.bathrooms, lang)}
                  </div>
                  <div className="text-xs text-[#77766F]">{t.property.bathrooms}</div>
                </div>

                <div className="p-4 bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm">
                  <Maximize2 className="w-5 h-5 text-[#B99A65] mb-2" />
                  <div className="text-lg font-semibold text-[#1C2421] tabular-nums">
                    {formatArea(property.area, lang)}
                  </div>
                  <div className="text-xs text-[#77766F]">{t.property.area}</div>
                </div>

                <div className="p-4 bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm">
                  <span className="text-xs text-[#B99A65] font-medium block mb-2">
                    {t.property.delivery}
                  </span>
                  <div className="text-base font-semibold text-[#1C2421]">
                    {property.delivery[lang]}
                  </div>
                  <div className="text-xs text-[#77766F]">{property.status[lang]}</div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white border border-[#E9E2D7] rounded-sm p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[#1C2421] mb-4">
                {t.property.description}
              </h2>
              <p className="text-base text-[#77766F] leading-relaxed">
                {property.description[lang]}
              </p>
            </div>

            {/* Interior & Exterior Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-[#E9E2D7] rounded-sm p-6">
                <h2 className="font-display text-xl font-semibold text-[#1C2421] mb-4 pb-3 border-b border-[#E9E2D7]">
                  {t.property.interiorInfo}
                </h2>
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#77766F]">{t.property.finishing}</dt>
                    <dd className="font-medium text-[#1C2421] text-end">{property.finishing[lang]}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#77766F]">{t.property.floor}</dt>
                    <dd className="font-medium text-[#1C2421] text-end">{property.floors[lang]}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#77766F]">{t.property.area}</dt>
                    <dd className="font-medium text-[#1C2421] tabular-nums">
                      {formatArea(property.area, lang)}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="bg-white border border-[#E9E2D7] rounded-sm p-6">
                <h2 className="font-display text-xl font-semibold text-[#1C2421] mb-4 pb-3 border-b border-[#E9E2D7]">
                  {t.property.exteriorInfo}
                </h2>
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#77766F]">{t.property.orientation}</dt>
                    <dd className="font-medium text-[#1C2421] text-end">
                      {property.orientation[lang]}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#77766F]">{t.property.parking}</dt>
                    <dd className="font-medium text-[#1C2421] tabular-nums">
                      {formatNumber(property.parking, lang)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#77766F]">{t.property.delivery}</dt>
                    <dd className="font-medium text-[#1C2421]">{property.delivery[lang]}</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Amenities */}
            <div className="bg-white border border-[#E9E2D7] rounded-sm p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[#1C2421] mb-5">
                {t.property.amenities}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                {property.amenities[lang].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-[#1C2421] p-3 bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm"
                  >
                    <Check className="w-4 h-4 text-[#B99A65] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location Visual */}
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#1C2421] mb-4">
                {t.property.locationMap}
              </h2>
              <DistrictLocationVisual
                locationId={property.locationId}
                locationName={locationName}
              />
            </div>
          </div>

          {/* Sticky Right Inquiry Sidebar */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <ViewingRequestForm agent={property.agent} propertyTitle={property.title[lang]} />
          </div>
        </div>

        {/* Similar Properties Slider */}
        {similarProperties.length > 0 && (
          <section className="mt-20 pt-14 border-t border-[#E9E2D7]">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C2421] mb-8">
              {t.property.similarTitle}
            </h2>
            <Swiper
              key={`sim-${lang}-${property.id}`}
              dir={isRTL ? 'rtl' : 'ltr'}
              modules={[Pagination]}
              spaceBetween={24}
              slidesPerView={1}
              pagination={{ clickable: true }}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              className="dark-pagination pb-12"
            >
              {similarProperties.map((sim, idx) => (
                <SwiperSlide key={sim.id}>
                  <PropertyCard property={sim} index={idx} />
                </SwiperSlide>
              ))}
            </Swiper>
          </section>
        )}
      </div>
    </div>
  );
}
