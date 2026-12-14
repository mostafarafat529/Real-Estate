import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LOCATIONS, PROPERTY_TYPES, properties } from '../data/properties';
import { formatNumber } from '../utils/formatters';
import PropertyCard from '../components/common/PropertyCard';
import PropertiesFiltersSidebar from '../components/properties/PropertiesFiltersSidebar';

const PAGE_SIZE = 6;

export default function Properties() {
  const { lang, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    keyword: searchParams.get('q') || '',
    type: searchParams.get('type') || '',
    location: searchParams.get('location') || '',
    purpose: searchParams.get('purpose') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    minBedrooms: searchParams.get('minBedrooms') || '',
    minBathrooms: searchParams.get('minBathrooms') || '',
    minArea: searchParams.get('minArea') || '',
  });

  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync URL query updates (e.g. clicking footer category link)
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      type: searchParams.get('type') || '',
      location: searchParams.get('location') || '',
      purpose: searchParams.get('purpose') || '',
      minPrice: searchParams.get('minPrice') || '',
      maxPrice: searchParams.get('maxPrice') || '',
    }));
    setCurrentPage(1);
  }, [searchParams]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleReset = () => {
    const empty = {
      keyword: '',
      type: '',
      location: '',
      purpose: '',
      minPrice: '',
      maxPrice: '',
      minBedrooms: '',
      minBathrooms: '',
      minArea: '',
    };
    setFilters(empty);
    setSearchParams({});
    setCurrentPage(1);
  };

  const filteredProperties = useMemo(() => {
    const q = filters.keyword.trim().toLowerCase();

    const list = properties.filter((item) => {
      if (filters.type && item.typeId !== filters.type) return false;
      if (filters.location && item.locationId !== filters.location) return false;
      if (filters.purpose && item.purpose !== filters.purpose) return false;
      if (filters.minPrice && item.price < Number(filters.minPrice)) return false;
      if (filters.maxPrice && item.price > Number(filters.maxPrice)) return false;
      if (filters.minBedrooms && item.bedrooms < Number(filters.minBedrooms)) return false;
      if (filters.minBathrooms && item.bathrooms < Number(filters.minBathrooms)) return false;
      if (filters.minArea && item.area < Number(filters.minArea)) return false;

      if (q) {
        const locObj = LOCATIONS.find((l) => l.id === item.locationId);
        const typeObj = PROPERTY_TYPES.find((pt) => pt.id === item.typeId);
        const haystack = [
          item.title.ar,
          item.title.en,
          item.description.ar,
          item.description.en,
          locObj?.ar || '',
          locObj?.en || '',
          typeObj?.ar || '',
          typeObj?.en || '',
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'area-desc') return b.area - a.area;
      return Number(b.featured) - Number(a.featured);
    });
  }, [filters, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / PAGE_SIZE));
  const paginated = filteredProperties.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return (
    <div className="pt-20 bg-[#F8F7F3] min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#25352D] text-white py-14 lg:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#1C2421]">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-xs text-[#E9E2D7]/75 mb-4" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-[#B99A65] transition-colors">
              {t.propertiesPage.breadcrumbsHome}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#B99A65]">{t.propertiesPage.breadcrumbsCurrent}</span>
          </nav>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-3">
            {t.propertiesPage.title}
          </h1>
          <p className="text-sm sm:text-base text-[#E9E2D7]/85 max-w-2xl">
            {t.propertiesPage.subtitle}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        {/* Top Toolbar */}
        <div className="bg-white border border-[#E9E2D7] rounded-sm p-4 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#77766F] absolute top-1/2 -translate-y-1/2 start-3.5" />
            <input
              type="text"
              value={filters.keyword}
              onChange={(e) => handleFilterChange('keyword', e.target.value)}
              placeholder={t.search.keywordPlaceholder}
              className="w-full h-11 ps-10 pe-4 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm text-[#1C2421] focus:outline-none focus:border-[#B99A65]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between md:justify-end gap-3">
            <span className="text-xs sm:text-sm text-[#77766F] tabular-nums">
              <strong className="text-[#1C2421] font-semibold">
                {formatNumber(filteredProperties.length, lang)}
              </strong>{' '}
              {t.propertiesPage.resultsCount}
            </span>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label={t.propertiesPage.sortBy}
              className="h-10 px-3 text-xs sm:text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm text-[#1C2421] focus:outline-none focus:border-[#B99A65]"
            >
              <option value="featured">{t.propertiesPage.sortNewest}</option>
              <option value="price-asc">{t.propertiesPage.sortPriceAsc}</option>
              <option value="price-desc">{t.propertiesPage.sortPriceDesc}</option>
              <option value="area-desc">{t.propertiesPage.sortAreaDesc}</option>
            </select>

            <div className="hidden sm:flex items-center border border-[#E9E2D7] rounded-sm overflow-hidden">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid View"
                className={`w-10 h-10 flex items-center justify-center transition-colors ${
                  viewMode === 'grid' ? 'bg-[#25352D] text-white' : 'bg-white text-[#77766F]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List View"
                className={`w-10 h-10 flex items-center justify-center transition-colors ${
                  viewMode === 'list' ? 'bg-[#25352D] text-white' : 'bg-white text-[#77766F]'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 h-10 bg-[#25352D] text-white text-xs font-medium rounded-sm"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>{t.propertiesPage.filtersTitle}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block lg:col-span-3 lg:sticky lg:top-24">
            <PropertiesFiltersSidebar
              filters={filters}
              onChange={handleFilterChange}
              onReset={handleReset}
            />
          </div>

          {/* Results Grid / List */}
          <div className="lg:col-span-9">
            {paginated.length === 0 ? (
              <div className="bg-white border border-[#E9E2D7] rounded-sm p-12 text-center">
                <h2 className="font-display text-2xl font-semibold text-[#1C2421] mb-2">
                  {t.propertiesPage.noResultsTitle}
                </h2>
                <p className="text-sm text-[#77766F] mb-6 max-w-md mx-auto">
                  {t.propertiesPage.noResultsDesc}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 bg-[#25352D] text-white text-sm font-medium rounded-sm hover:bg-[#1C2421] transition-colors"
                >
                  {t.propertiesPage.resetFilters}
                </button>
              </div>
            ) : (
              <>
                <div
                  className={
                    viewMode === 'list'
                      ? 'flex flex-col gap-6'
                      : 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
                  }
                >
                  {paginated.map((property, idx) => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      layout={viewMode}
                      index={idx}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-10 flex items-center justify-center gap-2">
                    <button
                      type="button"
                      disabled={currentPage === 1}
                      onClick={() => {
                        setCurrentPage((p) => Math.max(1, p - 1));
                        window.scrollTo({ top: 180, behavior: 'smooth' });
                      }}
                      className="px-4 py-2 text-xs sm:text-sm border border-[#E9E2D7] bg-white rounded-sm disabled:opacity-40 hover:border-[#B99A65] transition-colors"
                    >
                      {t.propertiesPage.prevPage}
                    </button>

                    {Array.from({ length: totalPages }).map((_, idx) => {
                      const pageNum = idx + 1;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => {
                            setCurrentPage(pageNum);
                            window.scrollTo({ top: 180, behavior: 'smooth' });
                          }}
                          className={`w-10 h-10 text-sm font-medium rounded-sm border transition-colors tabular-nums ${
                            currentPage === pageNum
                              ? 'bg-[#25352D] border-[#25352D] text-white'
                              : 'bg-white border-[#E9E2D7] text-[#1C2421] hover:border-[#B99A65]'
                          }`}
                        >
                          {formatNumber(pageNum, lang)}
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      disabled={currentPage === totalPages}
                      onClick={() => {
                        setCurrentPage((p) => Math.min(totalPages, p + 1));
                        window.scrollTo({ top: 180, behavior: 'smooth' });
                      }}
                      className="px-4 py-2 text-xs sm:text-sm border border-[#E9E2D7] bg-white rounded-sm disabled:opacity-40 hover:border-[#B99A65] transition-colors"
                    >
                      {t.propertiesPage.nextPage}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-[#1C2421]/60 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-sm bg-[#F8F7F3] h-full overflow-y-auto p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="font-display text-lg font-semibold text-[#1C2421]">
                {t.propertiesPage.filtersTitle}
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-sm border border-[#E9E2D7] bg-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <PropertiesFiltersSidebar
              filters={filters}
              onChange={handleFilterChange}
              onReset={handleReset}
            />
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-4 w-full py-3 bg-[#25352D] text-white text-sm font-medium rounded-sm"
            >
              {t.propertiesPage.applyFilters}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
