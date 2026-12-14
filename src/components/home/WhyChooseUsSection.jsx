import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../common/SectionHeader';

export default function WhyChooseUsSection() {
  const { lang, t } = useLanguage();

  const numbers = lang === 'ar' ? ['٠١', '٠٢', '٠٣', '٠٤'] : ['01', '02', '03', '04'];

  return (
    <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-[#E9E2D7]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow={t.brand}
          title={t.home.whyTitle}
          subtitle={t.home.whySubtitle}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.home.whyItems.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="p-6 lg:p-7 bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm flex flex-col justify-between"
            >
              <div>
                <span className="font-display text-2xl font-semibold text-[#B99A65] block mb-4 tabular-nums">
                  {numbers[idx]}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#1C2421] mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[#77766F] leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
