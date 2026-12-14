import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, MapPin, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useLanguage } from '../context/LanguageContext';
import { projects } from '../data/projects';
import { properties } from '../data/properties';
import { formatPriceEGP } from '../utils/formatters';
import SafeImage from '../components/common/SafeImage';
import PropertyCard from '../components/common/PropertyCard';
import PropertyGalleryLightbox from '../components/properties/PropertyGalleryLightbox';
import MasterplanVisual from '../components/projects/MasterplanVisual';

export default function ProjectDetails() {
  const { id } = useParams();
  const { lang, t, isRTL } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [requested, setRequested] = useState(false);

  const project = projects.find((p) => p.id === id);
  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  if (!project) {
    return (
      <div className="pt-32 pb-24 px-4 text-center max-w-xl mx-auto">
        <h1 className="font-display text-3xl font-semibold text-[#1C2421] mb-3">
          {t.notFound.title}
        </h1>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#25352D] text-white text-sm font-medium rounded-sm"
        >
          {t.nav.projects}
        </Link>
      </div>
    );
  }

  const projectUnits = properties.filter((p) => p.projectId === project.id);
  const fallbackUnits =
    projectUnits.length > 0
      ? projectUnits
      : properties.filter((p) => p.locationId === project.locationId).slice(0, 3);

  const handleRequestInfo = (e) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 8) {
      toast.error(t.contactPage.validationError);
      return;
    }
    setRequested(true);
    toast.success(t.contactPage.sentToast);
  };

  return (
    <div className="bg-[#F8F7F3] min-h-screen">
      {/* Full-Screen Project Hero */}
      <section className="relative h-[68vh] min-h-[480px] bg-[#1C2421] flex items-end">
        <SafeImage
          src={project.images[0]}
          alt={project.name[lang]}
          fallbackTitle={project.name[lang]}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C2421]/90 via-[#1C2421]/45 to-[#1C2421]/30" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-12 text-white">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs text-[#E9E2D7] hover:text-[#B99A65] mb-5 transition-colors"
          >
            <BackIcon className="w-4 h-4" />
            <span>{t.nav.projects}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#E9E2D7] mb-3">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#B99A65]" />
              {project.location[lang]}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.developer[lang]}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#B99A65]">{project.status[lang]}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white mb-3">
            {project.name[lang]}
          </h1>
          <p className="text-base sm:text-lg text-[#E9E2D7]/90 max-w-2xl">
            {project.shortDesc[lang]}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* Key Metrics Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white border border-[#E9E2D7] rounded-sm p-5">
            <span className="text-xs text-[#77766F] block mb-1">{t.projectsPage.startingFrom}</span>
            <span className="text-xl font-semibold text-[#25352D] tabular-nums">
              {formatPriceEGP(project.startingPrice, lang)}
            </span>
          </div>
          <div className="bg-white border border-[#E9E2D7] rounded-sm p-5">
            <span className="text-xs text-[#77766F] block mb-1">{t.projectsPage.developer}</span>
            <span className="text-base font-semibold text-[#1C2421]">
              {project.developer[lang]}
            </span>
          </div>
          <div className="bg-white border border-[#E9E2D7] rounded-sm p-5">
            <span className="text-xs text-[#77766F] block mb-1">{t.projectsPage.deliveryDate}</span>
            <span className="text-base font-semibold text-[#1C2421]">{project.delivery[lang]}</span>
          </div>
          <div className="bg-white border border-[#E9E2D7] rounded-sm p-5">
            <span className="text-xs text-[#77766F] block mb-1">{t.projectsPage.paymentPlan}</span>
            <span className="text-base font-semibold text-[#1C2421]">
              {project.paymentPlan[lang]}
            </span>
          </div>
        </div>

        {/* Overview + Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <PropertyGalleryLightbox images={project.images} title={project.name[lang]} />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E9E2D7] rounded-sm p-6 sm:p-7">
              <h2 className="font-display text-2xl font-semibold text-[#1C2421] mb-4">
                {t.projectsPage.overview}
              </h2>
              <p className="text-sm sm:text-base text-[#77766F] leading-relaxed mb-6">
                {project.overview[lang]}
              </p>

              <h3 className="text-sm font-semibold text-[#1C2421] mb-3">
                {t.projectsPage.unitTypes}
              </h3>
              <ul className="space-y-2.5">
                {project.unitTypes[lang].map((unit) => (
                  <li key={unit} className="flex items-center gap-2.5 text-sm text-[#1C2421]">
                    <Check className="w-4 h-4 text-[#B99A65] shrink-0" />
                    <span>{unit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Request Brochure Form */}
            <div className="bg-[#25352D] text-white rounded-sm p-6 sm:p-7">
              <h3 className="font-display text-2xl font-semibold mb-2">
                {t.projectsPage.requestInfo}
              </h3>
              <p className="text-xs text-[#E9E2D7]/80 mb-5">{t.contactPage.demoNote}</p>

              {requested ? (
                <div className="p-4 bg-[#1C2421] rounded-sm text-center">
                  <CheckCircle2 className="w-7 h-7 text-[#B99A65] mx-auto mb-2" />
                  <p className="text-sm font-medium">{t.contactPage.sentToast}</p>
                </div>
              ) : (
                <form onSubmit={handleRequestInfo} className="space-y-3">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contactPage.name}
                    className="w-full h-11 px-3.5 text-sm bg-[#1C2421] border border-white/15 rounded-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#B99A65]"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.contactPage.phone}
                    className="w-full h-11 px-3.5 text-sm bg-[#1C2421] border border-white/15 rounded-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#B99A65]"
                  />
                  <button
                    type="submit"
                    className="w-full h-11 bg-[#B99A65] hover:bg-[#a68753] text-white text-sm font-medium rounded-sm transition-colors"
                  >
                    {t.projectsPage.requestInfo}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Facilities */}
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C2421] mb-6">
            {t.projectsPage.facilities}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.facilities[lang].map((fac) => (
              <div
                key={fac}
                className="p-4 bg-white border border-[#E9E2D7] rounded-sm flex items-center gap-3 text-sm text-[#1C2421]"
              >
                <Check className="w-4 h-4 text-[#B99A65] shrink-0" />
                <span>{fac}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Masterplan */}
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C2421] mb-6">
            {t.projectsPage.masterplan}
          </h2>
          <MasterplanVisual zones={project.masterplanZones[lang]} projectName={project.name[lang]} />
        </div>

        {/* Available Units */}
        {fallbackUnits.length > 0 && (
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C2421] mb-6">
              {t.projectsPage.availableUnits}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {fallbackUnits.map((unit, idx) => (
                <PropertyCard key={unit.id} property={unit} index={idx} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
