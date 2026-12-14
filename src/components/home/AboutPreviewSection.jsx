import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { IMAGES } from '../../utils/formatters';
import SafeImage from '../common/SafeImage';
import AnimatedCounter from '../common/AnimatedCounter';

export default function AboutPreviewSection() {
  const { lang, t, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowUpLeft : ArrowUpRight;

  const stats = [
    { value: 10, suffix: '+', label: t.home.stats.years },
    { value: 150, suffix: '+', label: t.home.stats.properties },
    { value: 25, suffix: '+', label: t.home.stats.projects },
    { value: 500, suffix: '+', label: t.home.stats.clients },
  ];

  return (
    <section className="py-20 lg:py-24 bg-[#E9E2D7]/45 border-y border-[#E9E2D7] px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 relative min-h-[340px] lg:min-h-[480px] overflow-hidden rounded-sm bg-[#25352D]"
          >
            <SafeImage
              src={IMAGES.courtyardVilla}
              alt={t.home.aboutTitle}
              fallbackTitle="ELITE ESTATES Architecture"
              className="w-full h-full lg:h-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 flex flex-col justify-between py-2"
          >
            <div>
              <span className="text-xs md:text-sm font-medium text-[#B99A65] tracking-wider block mb-3">
                {t.home.aboutEyebrow}
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#1C2421] leading-[1.2] mb-5">
                {t.home.aboutTitle}
              </h2>
              <p className="text-base text-[#77766F] leading-relaxed mb-8">{t.home.aboutDesc}</p>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#25352D] hover:bg-[#1C2421] text-white text-sm font-medium rounded-sm transition-colors"
              >
                <span>{t.home.discoverMore}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
            </div>

            <div className="mt-12 pt-8 border-t border-[#1C2421]/10 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-3xl md:text-4xl font-semibold text-[#25352D] mb-1">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} lang={lang} />
                  </div>
                  <div className="text-xs text-[#77766F]">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
