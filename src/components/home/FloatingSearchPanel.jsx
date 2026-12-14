import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { LOCATIONS, PROPERTY_TYPES } from '../../data/properties';

export default function FloatingSearchPanel() {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();

  const [type, setType] = useState('');
  const [location, setLocation] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [purpose, setPurpose] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (type) params.set('type', type);
    if (location) params.set('location', location);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    if (purpose) params.set('purpose', purpose);
    const query = params.toString();
    navigate(query ? `/properties?${query}` : '/properties');
  };

  return (
    <section id="search-panel" className="relative z-30 -mt-12 sm:-mt-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-[#E9E2D7] rounded-sm shadow-[0_18px_45px_rgba(28,36,33,0.08)] p-5 sm:p-6 lg:p-7"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end">
            <div>
              <label className="block text-xs font-medium text-[#77766F] mb-1.5">
                {t.search.propertyType}
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full h-11 px-3 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm text-[#1C2421] focus:outline-none focus:border-[#B99A65]"
              >
                <option value="">{t.search.allTypes}</option>
                {PROPERTY_TYPES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#77766F] mb-1.5">
                {t.search.location}
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full h-11 px-3 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm text-[#1C2421] focus:outline-none focus:border-[#B99A65]"
              >
                <option value="">{t.search.allLocations}</option>
                {LOCATIONS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#77766F] mb-1.5">
                {t.search.priceFrom}
              </label>
              <input
                type="number"
                min="0"
                step="500000"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="5,000,000"
                className="w-full h-11 px-3 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm text-[#1C2421] tabular-nums focus:outline-none focus:border-[#B99A65]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#77766F] mb-1.5">
                {t.search.priceTo}
              </label>
              <input
                type="number"
                min="0"
                step="500000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="50,000,000"
                className="w-full h-11 px-3 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm text-[#1C2421] tabular-nums focus:outline-none focus:border-[#B99A65]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#77766F] mb-1.5">
                {t.search.purpose}
              </label>
              <select
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="w-full h-11 px-3 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm text-[#1C2421] focus:outline-none focus:border-[#B99A65]"
              >
                <option value="">{t.search.allPurposes}</option>
                <option value="sale">{t.search.sale}</option>
                <option value="rent">{t.search.rent}</option>
              </select>
            </div>

            <div>
              <button
                type="submit"
                className="w-full h-11 px-5 bg-[#25352D] hover:bg-[#1C2421] text-white text-sm font-medium rounded-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <Search className="w-4 h-4 text-[#B99A65]" />
                <span>{t.search.searchBtn}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
