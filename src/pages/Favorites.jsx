import { Link } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useFavorites } from '../context/FavoritesContext';
import { properties } from '../data/properties';
import PropertyCard from '../components/common/PropertyCard';

export default function Favorites() {
  const { t } = useLanguage();
  const { favorites, clearFavorites } = useFavorites();

  const savedProperties = properties.filter((p) => favorites.includes(p.id));

  return (
    <div className="pt-20 bg-[#F8F7F3] min-h-screen">
      <section className="bg-[#25352D] text-white py-14 px-4 sm:px-6 lg:px-8 border-b border-[#1C2421]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-medium text-[#B99A65] tracking-wider block mb-3">
              {t.brand}
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-2">
              {t.favoritesPage.title}
            </h1>
            <p className="text-sm text-[#E9E2D7]/85">{t.favoritesPage.subtitle}</p>
          </div>

          {savedProperties.length > 0 && (
            <button
              type="button"
              onClick={clearFavorites}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/25 hover:border-[#B99A65] text-xs font-medium rounded-sm transition-colors self-start sm:self-auto"
            >
              <Trash2 className="w-4 h-4 text-[#B99A65]" />
              <span>{t.favoritesPage.clearAll}</span>
            </button>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {savedProperties.length === 0 ? (
          <div className="bg-white border border-[#E9E2D7] rounded-sm p-12 sm:p-16 text-center max-w-xl mx-auto">
            <div className="w-14 h-14 mx-auto mb-5 rounded-sm bg-[#F8F7F3] border border-[#E9E2D7] flex items-center justify-center">
              <Heart className="w-6 h-6 text-[#B99A65]" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#1C2421] mb-2">
              {t.favoritesPage.emptyTitle}
            </h2>
            <p className="text-sm text-[#77766F] leading-relaxed mb-7">
              {t.favoritesPage.emptyDesc}
            </p>
            <Link
              to="/properties"
              className="inline-flex items-center px-6 py-3 bg-[#25352D] hover:bg-[#1C2421] text-white text-sm font-medium rounded-sm transition-colors"
            >
              {t.favoritesPage.browseBtn}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedProperties.map((property, idx) => (
              <PropertyCard key={property.id} property={property} index={idx} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
