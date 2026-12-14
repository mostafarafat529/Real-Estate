import { Link } from 'react-router-dom';
import { BedDouble, Bath, Maximize2, Heart, ArrowUpRight, ArrowUpLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { useFavorites } from '../../context/FavoritesContext';
import { LOCATIONS, PROPERTY_TYPES } from '../../data/properties';
import { formatArea, formatNumber, formatPriceEGP } from '../../utils/formatters';
import SafeImage from './SafeImage';

export default function PropertyCard({ property, layout = 'grid', index = 0 }) {
  const { lang, t, isRTL } = useLanguage();
  const { isFavorite, toggleFavorite } = useFavorites();

  const saved = isFavorite(property.id);
  const locationObj = LOCATIONS.find((l) => l.id === property.locationId);
  const typeObj = PROPERTY_TYPES.find((p) => p.id === property.typeId);
  const locationName = locationObj ? locationObj[lang] : '';
  const typeName = typeObj ? typeObj[lang] : '';
  const purposeLabel = property.purpose === 'rent' ? t.property.rentLabel : t.property.saleLabel;
  const ArrowIcon = isRTL ? ArrowUpLeft : ArrowUpRight;

  if (layout === 'list') {
    return (
      <motion.article
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
        className="group bg-white border border-[#E9E2D7] rounded-sm overflow-hidden grid grid-cols-1 md:grid-cols-12 transition-colors hover:border-[#B99A65]/60"
      >
        <div className="md:col-span-5 relative aspect-[4/3] md:aspect-auto overflow-hidden bg-[#E9E2D7]">
          <Link to={`/properties/${property.id}`} className="block w-full h-full">
            <SafeImage
              src={property.images[0]}
              alt={property.title[lang]}
              fallbackTitle={property.title[lang]}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </Link>
          <button
            type="button"
            onClick={() => toggleFavorite(property.id)}
            aria-label={saved ? t.property.removeFav : t.property.saveFav}
            className="absolute top-3 end-3 w-10 h-10 flex items-center justify-center rounded-sm bg-white/90 text-[#1C2421] hover:bg-white transition-colors"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                saved ? 'fill-[#B99A65] text-[#B99A65]' : 'text-[#1C2421]'
              }`}
            />
          </button>
        </div>

        <div className="md:col-span-7 p-6 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#77766F] mb-2">
              <span className="font-medium text-[#25352D]">{typeName}</span>
              <span aria-hidden="true">·</span>
              <span>{purposeLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{locationName}</span>
            </div>

            <Link to={`/properties/${property.id}`}>
              <h3 className="font-display text-xl md:text-2xl font-semibold text-[#1C2421] group-hover:text-[#25352D] transition-colors leading-snug mb-3">
                {property.title[lang]}
              </h3>
            </Link>

            <p className="text-sm text-[#77766F] line-clamp-2 leading-relaxed mb-5">
              {property.description[lang]}
            </p>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-5 text-sm text-[#1C2421] pb-4 mb-4 border-b border-[#E9E2D7]">
              {property.bedrooms > 0 && (
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <BedDouble className="w-4 h-4 text-[#B99A65]" strokeWidth={1.6} />
                  {formatNumber(property.bedrooms, lang)} {t.property.bedrooms}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Bath className="w-4 h-4 text-[#B99A65]" strokeWidth={1.6} />
                {formatNumber(property.bathrooms, lang)} {t.property.bathrooms}
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Maximize2 className="w-4 h-4 text-[#B99A65]" strokeWidth={1.6} />
                {formatArea(property.area, lang)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="text-lg md:text-xl font-semibold text-[#25352D] tabular-nums">
                {formatPriceEGP(property.price, lang, property.purpose)}
              </div>
              <Link
                to={`/properties/${property.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C2421] hover:text-[#B99A65] transition-colors whitespace-nowrap shrink-0"
              >
                {t.property.viewDetails}
                <ArrowIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
      className="group bg-white border border-[#E9E2D7] rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B99A65]/70"
    >
      <div>
        <div className="relative aspect-[4/3] overflow-hidden bg-[#E9E2D7]">
          <Link to={`/properties/${property.id}`} className="block w-full h-full">
            <SafeImage
              src={property.images[0]}
              alt={property.title[lang]}
              fallbackTitle={property.title[lang]}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </Link>
          <button
            type="button"
            onClick={() => toggleFavorite(property.id)}
            aria-label={saved ? t.property.removeFav : t.property.saveFav}
            className="absolute top-3 end-3 w-10 h-10 flex items-center justify-center rounded-sm bg-white/92 text-[#1C2421] hover:bg-white transition-colors"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                saved ? 'fill-[#B99A65] text-[#B99A65]' : 'text-[#1C2421]'
              }`}
            />
          </button>
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#1C2421]/75 via-[#1C2421]/25 to-transparent px-4 py-3 flex items-center justify-between text-xs text-white">
            <span>{purposeLabel}</span>
            <span>{property.status[lang]}</span>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-2 text-xs text-[#77766F] mb-2">
            <span className="font-medium text-[#25352D]">{typeName}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{locationName}</span>
          </div>

          <Link to={`/properties/${property.id}`}>
            <h3 className="font-display text-xl font-semibold text-[#1C2421] group-hover:text-[#25352D] transition-colors leading-snug line-clamp-2 min-h-[3.2rem]">
              {property.title[lang]}
            </h3>
          </Link>

          <div className="mt-4 pt-4 border-t border-[#E9E2D7] flex items-center justify-between text-xs md:text-sm text-[#77766F]">
            {property.bedrooms > 0 ? (
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <BedDouble className="w-4 h-4 text-[#B99A65]" strokeWidth={1.6} />
                {formatNumber(property.bedrooms, lang)} {t.property.bedrooms}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5">{typeName}</span>
            )}
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Bath className="w-4 h-4 text-[#B99A65]" strokeWidth={1.6} />
              {formatNumber(property.bathrooms, lang)} {t.property.bathrooms}
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Maximize2 className="w-4 h-4 text-[#B99A65]" strokeWidth={1.6} />
              {formatArea(property.area, lang)}
            </span>
          </div>
        </div>
      </div>

      <div className="px-5 pb-5 flex items-center justify-between gap-3">
        <span className="text-base md:text-lg font-semibold text-[#25352D] tabular-nums">
          {formatPriceEGP(property.price, lang, property.purpose)}
        </span>
        <Link
          to={`/properties/${property.id}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-[#1C2421] hover:text-[#B99A65] transition-colors whitespace-nowrap shrink-0"
        >
          {t.property.viewDetails}
          <ArrowIcon className="w-4 h-4" />
        </Link>
      </div>
    </motion.article>
  );
}
