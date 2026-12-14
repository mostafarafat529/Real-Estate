import { RotateCcw } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { LOCATIONS, PROPERTY_TYPES } from '../../data/properties';

export default function PropertiesFiltersSidebar({ filters, onChange, onReset }) {
  const { lang, t } = useLanguage();

  return (
    <aside className="bg-white border border-[#E9E2D7] rounded-sm p-6 space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-[#E9E2D7]">
        <h2 className="font-display text-xl font-semibold text-[#1C2421]">
          {t.propertiesPage.filtersTitle}
        </h2>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#77766F] hover:text-[#B99A65] transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t.propertiesPage.resetFilters}</span>
        </button>
      </div>

      {/* Purpose */}
      <div>
        <label className="block text-xs font-medium text-[#77766F] mb-2">
          {t.search.purpose}
        </label>
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm">
          {[
            { value: '', label: t.search.allPurposes },
            { value: 'sale', label: t.search.sale },
            { value: 'rent', label: t.search.rent },
          ].map((opt) => (
            <button
              key={opt.value || 'all'}
              type="button"
              onClick={() => onChange('purpose', opt.value)}
              className={`py-2 text-xs font-medium rounded-sm transition-colors ${
                filters.purpose === opt.value
                  ? 'bg-[#25352D] text-white'
                  : 'text-[#1C2421] hover:bg-[#E9E2D7]/60'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Location */}
      <div>
        <label className="block text-xs font-medium text-[#77766F] mb-2">
          {t.search.location}
        </label>
        <select
          value={filters.location}
          onChange={(e) => onChange('location', e.target.value)}
          className="w-full h-11 px-3 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm text-[#1C2421] focus:outline-none focus:border-[#B99A65]"
        >
          <option value="">{t.search.allLocations}</option>
          {LOCATIONS.map((loc) => (
            <option key={loc.id} value={loc.id}>
              {loc[lang]}
            </option>
          ))}
        </select>
      </div>

      {/* Property Type */}
      <div>
        <label className="block text-xs font-medium text-[#77766F] mb-2">
          {t.search.propertyType}
        </label>
        <select
          value={filters.type}
          onChange={(e) => onChange('type', e.target.value)}
          className="w-full h-11 px-3 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm text-[#1C2421] focus:outline-none focus:border-[#B99A65]"
        >
          <option value="">{t.search.allTypes}</option>
          {PROPERTY_TYPES.map((type) => (
            <option key={type.id} value={type.id}>
              {type[lang]}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-[#77766F] mb-1.5">
            {t.search.priceFrom}
          </label>
          <input
            type="number"
            min="0"
            value={filters.minPrice}
            onChange={(e) => onChange('minPrice', e.target.value)}
            placeholder="0"
            className="w-full h-10 px-2.5 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm tabular-nums focus:outline-none focus:border-[#B99A65]"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#77766F] mb-1.5">
            {t.search.priceTo}
          </label>
          <input
            type="number"
            min="0"
            value={filters.maxPrice}
            onChange={(e) => onChange('maxPrice', e.target.value)}
            placeholder="60000000"
            className="w-full h-10 px-2.5 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm tabular-nums focus:outline-none focus:border-[#B99A65]"
          />
        </div>
      </div>

      {/* Bedrooms & Bathrooms */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-[#77766F] mb-1.5">
            {t.propertiesPage.minBedrooms}
          </label>
          <select
            value={filters.minBedrooms}
            onChange={(e) => onChange('minBedrooms', e.target.value)}
            className="w-full h-10 px-2.5 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm focus:outline-none focus:border-[#B99A65]"
          >
            <option value="">{t.propertiesPage.any}</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n}+
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#77766F] mb-1.5">
            {t.propertiesPage.minBathrooms}
          </label>
          <select
            value={filters.minBathrooms}
            onChange={(e) => onChange('minBathrooms', e.target.value)}
            className="w-full h-10 px-2.5 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm focus:outline-none focus:border-[#B99A65]"
          >
            <option value="">{t.propertiesPage.any}</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n}+
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Min Area */}
      <div>
        <label className="block text-xs font-medium text-[#77766F] mb-1.5">
          {t.propertiesPage.minArea}
        </label>
        <input
          type="number"
          min="0"
          step="25"
          value={filters.minArea}
          onChange={(e) => onChange('minArea', e.target.value)}
          placeholder="150"
          className="w-full h-10 px-3 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm tabular-nums focus:outline-none focus:border-[#B99A65]"
        />
      </div>
    </aside>
  );
}
