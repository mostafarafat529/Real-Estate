import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="pt-36 pb-24 px-4 text-center max-w-lg mx-auto">
      <div className="font-display text-6xl font-semibold text-[#B99A65] mb-3 tabular-nums">404</div>
      <h1 className="font-display text-3xl font-semibold text-[#1C2421] mb-3">
        {t.notFound.title}
      </h1>
      <p className="text-sm text-[#77766F] mb-8">{t.notFound.desc}</p>
      <Link
        to="/"
        className="inline-flex items-center px-6 py-3 bg-[#25352D] hover:bg-[#1C2421] text-white text-sm font-medium rounded-sm transition-colors"
      >
        {t.notFound.backHome}
      </Link>
    </div>
  );
}
