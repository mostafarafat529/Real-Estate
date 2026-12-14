import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { useLanguage } from '../context/LanguageContext';
import { services } from '../data/services';
import { LOCATIONS, PROPERTY_TYPES } from '../data/properties';
import SafeImage from '../components/common/SafeImage';

export default function Services() {
  const { lang, t, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowUpLeft : ArrowUpRight;

  const [form, setForm] = useState({
    ownerName: '',
    ownerPhone: '',
    location: 'fifth-settlement',
    category: 'apartment',
    price: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.ownerName.trim() || form.ownerPhone.trim().length < 8) {
      toast.error(t.contactPage.validationError);
      return;
    }
    setSubmitted(true);
    toast.success(t.servicesPage.listingSuccess);
  };

  return (
    <div className="pt-20 bg-[#F8F7F3] min-h-screen">
      {/* Header */}
      <section className="bg-[#25352D] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#1C2421]">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-medium text-[#B99A65] tracking-wider block mb-3">
            {t.brand}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-3">
            {t.servicesPage.title}
          </h1>
          <p className="text-sm sm:text-base text-[#E9E2D7]/85 max-w-2xl">
            {t.servicesPage.subtitle}
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((srv) => (
            <article
              key={srv.id}
              className="bg-white border border-[#E9E2D7] rounded-sm overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] bg-[#25352D] overflow-hidden">
                  <SafeImage
                    src={srv.image}
                    alt={srv.title[lang]}
                    fallbackTitle={srv.title[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="font-display text-xl font-semibold text-[#B99A65] block mb-2 tabular-nums">
                    {srv.number}.
                  </span>
                  <h2 className="font-display text-2xl font-semibold text-[#1C2421] mb-3">
                    {srv.title[lang]}
                  </h2>
                  <p className="text-sm text-[#1C2421] font-medium leading-relaxed mb-2">
                    {srv.summary[lang]}
                  </p>
                  <p className="text-sm text-[#77766F] leading-relaxed">{srv.details[lang]}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#E9E2D7]">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#25352D] hover:text-[#B99A65] transition-colors"
                >
                  <span>{t.home.ctaAdvisor}</span>
                  <ArrowIcon className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* List Your Property Form */}
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-[#E9E2D7]/45 border-t border-[#E9E2D7]">
        <div className="max-w-3xl mx-auto bg-white border border-[#E9E2D7] rounded-sm p-6 sm:p-10">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C2421] mb-2">
            {t.servicesPage.listTitle}
          </h2>
          <p className="text-sm text-[#77766F] mb-8">{t.servicesPage.listSubtitle}</p>

          {submitted ? (
            <div className="p-8 bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm text-center">
              <CheckCircle2 className="w-10 h-10 text-[#25352D] mx-auto mb-3" />
              <p className="text-base font-medium text-[#1C2421] mb-2">
                {t.servicesPage.listingSuccess}
              </p>
              <p className="text-xs text-[#77766F] mb-5">{t.contactPage.demoNote}</p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-5 py-2.5 bg-[#25352D] text-white text-xs font-medium rounded-sm"
              >
                {lang === 'ar' ? 'إضافة عقار آخر' : 'Submit Another Property'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#77766F] mb-1.5">
                    {t.servicesPage.ownerName}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.ownerName}
                    onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                    className="w-full h-11 px-3.5 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm focus:outline-none focus:border-[#B99A65]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#77766F] mb-1.5">
                    {t.servicesPage.ownerPhone}
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.ownerPhone}
                    onChange={(e) => setForm({ ...form, ownerPhone: e.target.value })}
                    placeholder="+20 100 ..."
                    className="w-full h-11 px-3.5 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm focus:outline-none focus:border-[#B99A65]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#77766F] mb-1.5">
                    {t.servicesPage.propertyLocation}
                  </label>
                  <select
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="w-full h-11 px-3 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm focus:outline-none focus:border-[#B99A65]"
                  >
                    {LOCATIONS.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#77766F] mb-1.5">
                    {t.servicesPage.propertyCategory}
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full h-11 px-3 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm focus:outline-none focus:border-[#B99A65]"
                  >
                    {PROPERTY_TYPES.map((pt) => (
                      <option key={pt.id} value={pt.id}>
                        {pt[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#77766F] mb-1.5">
                    {t.servicesPage.expectedPrice}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    placeholder="15,000,000"
                    className="w-full h-11 px-3 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm tabular-nums focus:outline-none focus:border-[#B99A65]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#77766F] mb-1.5">
                  {t.servicesPage.propertyNotes}
                </label>
                <textarea
                  rows={4}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full p-3.5 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm focus:outline-none focus:border-[#B99A65]"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 bg-[#25352D] hover:bg-[#1C2421] text-white text-sm font-medium rounded-sm transition-colors"
              >
                {t.servicesPage.submitListing}
              </button>
              <p className="text-[11px] text-[#77766F]">{t.contactPage.demoNote}</p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
