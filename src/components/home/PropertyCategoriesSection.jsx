import { Link } from 'react-router-dom';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { properties } from '../../data/properties';
import { IMAGES, formatNumber } from '../../utils/formatters';
import SectionHeader from '../common/SectionHeader';
import SafeImage from '../common/SafeImage';

export default function PropertyCategoriesSection() {
  const { lang, t, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowUpLeft : ArrowUpRight;

  const categories = [
    {
      id: 'villa',
      ar: 'فلل مستقلة',
      en: 'Standalone Villas',
      image: IMAGES.villaPool,
    },
    {
      id: 'apartment',
      ar: 'شقق سكنية',
      en: 'Luxury Apartments',
      image: IMAGES.interiorLiving,
    },
    {
      id: 'townhouse',
      ar: 'تاون هاوس',
      en: 'Townhouses',
      image: IMAGES.townhouseExterior,
    },
    {
      id: 'penthouse',
      ar: 'بنتهاوس',
      en: 'Penthouses',
      image: IMAGES.northCoast,
    },
  ];

  return (
    <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#F8F7F3]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow={t.nav.properties}
          title={t.home.categoriesTitle}
          subtitle={t.home.categoriesSubtitle}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => {
            const count = properties.filter((p) => p.typeId === cat.id).length;
            return (
              <Link
                key={cat.id}
                to={`/properties?type=${cat.id}`}
                className="group relative aspect-[3/4] overflow-hidden rounded-sm bg-[#25352D] block"
              >
                <SafeImage
                  src={cat.image}
                  alt={cat[lang]}
                  fallbackTitle={cat[lang]}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C2421]/85 via-[#1C2421]/20 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-6 text-white flex items-end justify-between gap-2">
                  <div>
                    <span className="text-xs text-[#E9E2D7]/80 block mb-1 tabular-nums">
                      {formatNumber(count, lang)} {t.propertiesPage.resultsCount}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-white">{cat[lang]}</h3>
                  </div>
                  <span className="w-9 h-9 flex items-center justify-center rounded-sm bg-white/15 group-hover:bg-[#B99A65] transition-colors shrink-0">
                    <ArrowIcon className="w-4 h-4 text-white" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
