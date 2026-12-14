import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { teamMembers } from '../data/team';
import { IMAGES } from '../utils/formatters';
import SafeImage from '../components/common/SafeImage';
import AnimatedCounter from '../components/common/AnimatedCounter';
import SectionHeader from '../components/common/SectionHeader';
import HomeCTA from '../components/home/HomeCTA';

export default function About() {
  const { lang, t } = useLanguage();

  const stats = [
    { value: 10, suffix: '+', label: t.home.stats.years },
    { value: 150, suffix: '+', label: t.home.stats.properties },
    { value: 25, suffix: '+', label: t.home.stats.projects },
    { value: 500, suffix: '+', label: t.home.stats.clients },
  ];

  const numbers = lang === 'ar' ? ['٠١', '٠٢', '٠٣', '٠٤'] : ['01', '02', '03', '04'];

  return (
    <div className="pt-20 bg-[#F8F7F3]">
      {/* About Hero */}
      <section className="bg-[#25352D] text-white py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-medium text-[#B99A65] tracking-wider block mb-3">
              {t.aboutPage.eyebrow}
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white leading-tight mb-6">
              {t.aboutPage.title}
            </h1>
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 bg-[#B99A65] hover:bg-[#a68753] text-white text-sm font-medium rounded-sm transition-colors"
            >
              {t.home.ctaAdvisor}
            </Link>
          </div>
          <div className="lg:col-span-5 aspect-[4/3] rounded-sm overflow-hidden border border-white/15">
            <SafeImage
              src={IMAGES.compoundAerial}
              alt={t.aboutPage.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-5 min-h-[320px] rounded-sm overflow-hidden bg-[#E9E2D7]">
            <SafeImage
              src={IMAGES.interiorLiving}
              alt={t.aboutPage.storyTitle}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C2421]">
              {t.aboutPage.storyTitle}
            </h2>
            <p className="text-base text-[#77766F] leading-relaxed">{t.aboutPage.storyP1}</p>
            <p className="text-base text-[#77766F] leading-relaxed">{t.aboutPage.storyP2}</p>

            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#E9E2D7]">
              <div className="bg-white border border-[#E9E2D7] rounded-sm p-6">
                <h3 className="font-display text-xl font-semibold text-[#25352D] mb-2">
                  {t.aboutPage.missionTitle}
                </h3>
                <p className="text-sm text-[#77766F] leading-relaxed">
                  {t.aboutPage.missionDesc}
                </p>
              </div>
              <div className="bg-white border border-[#E9E2D7] rounded-sm p-6">
                <h3 className="font-display text-xl font-semibold text-[#25352D] mb-2">
                  {t.aboutPage.visionTitle}
                </h3>
                <p className="text-sm text-[#77766F] leading-relaxed">
                  {t.aboutPage.visionDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-[#E9E2D7]/55 border-y border-[#E9E2D7] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-4xl sm:text-5xl font-semibold text-[#25352D] mb-2">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} lang={lang} />
              </div>
              <div className="text-sm text-[#77766F]">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Company Values */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-[#E9E2D7]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader eyebrow={t.brand} title={t.aboutPage.valuesTitle} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.aboutPage.values.map((val, idx) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="p-6 bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm"
              >
                <span className="font-display text-2xl font-semibold text-[#B99A65] block mb-3 tabular-nums">
                  {numbers[idx]}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#1C2421] mb-2">
                  {val.title}
                </h3>
                <p className="text-sm text-[#77766F] leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow={t.brand}
            title={t.aboutPage.teamTitle}
            subtitle={t.aboutPage.teamSubtitle}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white border border-[#E9E2D7] rounded-sm p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-16 h-16 rounded-sm bg-[#25352D] text-[#E9E2D7] flex items-center justify-center font-display text-2xl font-semibold mb-5">
                    {member.initials}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#1C2421] mb-1">
                    {member.name[lang]}
                  </h3>
                  <div className="text-xs font-medium text-[#B99A65] mb-3">
                    {member.role[lang]}
                  </div>
                  <p className="text-sm text-[#77766F] leading-relaxed mb-4">
                    {member.bio[lang]}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#E9E2D7] text-xs text-[#25352D] font-medium">
                  {member.specialty[lang]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#E9E2D7]/45 border-t border-[#E9E2D7]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader eyebrow={t.brand} title={t.aboutPage.achievementsTitle} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.aboutPage.achievements.map((ach) => (
              <div key={ach.title} className="bg-white border border-[#E9E2D7] rounded-sm p-7">
                <h3 className="font-display text-2xl font-semibold text-[#25352D] mb-2">
                  {ach.title}
                </h3>
                <p className="text-sm text-[#77766F] leading-relaxed">{ach.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HomeCTA />
    </div>
  );
}
