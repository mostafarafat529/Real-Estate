import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export default function HomeCTA() {
  const { t } = useLanguage();

  return (
    <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#25352D] text-white">
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-xs md:text-sm font-medium text-[#B99A65] tracking-wider block mb-4">
          {t.brand}
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight mb-5">
          {t.home.ctaTitle}
        </h2>
        <p className="text-base sm:text-lg text-[#E9E2D7]/85 leading-relaxed mb-9 max-w-2xl mx-auto">
          {t.home.ctaSubtitle}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/contact"
            className="px-7 py-3.5 bg-[#B99A65] hover:bg-[#a68753] text-white text-sm font-medium rounded-sm transition-colors whitespace-nowrap"
          >
            {t.home.ctaAdvisor}
          </Link>
          <Link
            to="/properties"
            className="px-7 py-3.5 border border-[#E9E2D7]/35 hover:bg-white/10 text-white text-sm font-medium rounded-sm transition-colors whitespace-nowrap"
          >
            {t.home.ctaExplore}
          </Link>
        </div>
      </div>
    </section>
  );
}
