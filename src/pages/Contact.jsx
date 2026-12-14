import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useLanguage } from '../context/LanguageContext';
import { getWhatsAppUrl } from '../utils/formatters';
import DistrictLocationVisual from '../components/properties/DistrictLocationVisual';

export default function Contact() {
  const { lang, t } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    inquiryType: t.contactPage.inquiryOptions[0],
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || form.phone.trim().length < 8 || !form.email.includes('@')) {
      toast.error(t.contactPage.validationError);
      return;
    }
    setSubmitted(true);
    toast.success(t.contactPage.sentToast);
  };

  const whatsappUrl = getWhatsAppUrl(
    '+201008429100',
    lang === 'ar'
      ? 'مرحباً ELITE ESTATES، أرغب في حجز استشارة عقارية.'
      : 'Hello ELITE ESTATES, I would like to schedule a property consultation.'
  );

  return (
    <div className="pt-20 bg-[#F8F7F3] min-h-screen">
      {/* Header */}
      <section className="bg-[#25352D] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#1C2421]">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-medium text-[#B99A65] tracking-wider block mb-3">
            {t.brand}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-3">
            {t.contactPage.title}
          </h1>
          <p className="text-sm sm:text-base text-[#E9E2D7]/85 max-w-2xl">
            {t.contactPage.subtitle}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Info & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E9E2D7] rounded-sm p-6 sm:p-7 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#B99A65] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-medium text-[#77766F] mb-1">
                    {t.contactPage.officeTitle}
                  </div>
                  <div className="text-sm font-medium text-[#1C2421]">
                    {t.contactPage.officeAddress}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#B99A65] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-medium text-[#77766F] mb-1">
                    {t.contactPage.phoneLabel}
                  </div>
                  <a
                    href="tel:+201008429100"
                    dir="ltr"
                    className="text-sm font-medium text-[#1C2421] hover:text-[#B99A65] tabular-nums"
                  >
                    {t.contactPage.phoneValue}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#B99A65] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-medium text-[#77766F] mb-1">
                    {t.contactPage.emailLabel}
                  </div>
                  <a
                    href="mailto:advisory@elite-estates-egypt.example"
                    className="text-sm font-medium text-[#1C2421] hover:text-[#B99A65] break-all"
                  >
                    {t.contactPage.emailValue}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#B99A65] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-medium text-[#77766F] mb-1">
                    {t.contactPage.hoursLabel}
                  </div>
                  <div className="text-sm font-medium text-[#1C2421]">
                    {t.contactPage.hoursValue}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E9E2D7] flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25352D] hover:bg-[#1C2421] text-white text-xs font-medium rounded-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#B99A65]" />
                  <span>{t.property.whatsapp}</span>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 border border-[#E9E2D7] hover:border-[#B99A65] text-xs font-medium rounded-sm text-[#1C2421] transition-colors"
                >
                  Instagram
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 border border-[#E9E2D7] hover:border-[#B99A65] text-xs font-medium rounded-sm text-[#1C2421] transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            <DistrictLocationVisual
              locationId="fifth-settlement"
              locationName={lang === 'ar' ? 'التجمع الخامس · القاهرة الجديدة' : 'Fifth Settlement · New Cairo'}
            />
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white border border-[#E9E2D7] rounded-sm p-6 sm:p-10">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C2421] mb-6">
              {t.contactPage.formTitle}
            </h2>

            {submitted ? (
              <div className="p-8 bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm text-center">
                <CheckCircle2 className="w-10 h-10 text-[#25352D] mx-auto mb-3" />
                <p className="text-base font-medium text-[#1C2421] mb-2">
                  {t.contactPage.sentToast}
                </p>
                <p className="text-xs text-[#77766F] mb-5">{t.contactPage.demoNote}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: '',
                      phone: '',
                      email: '',
                      inquiryType: t.contactPage.inquiryOptions[0],
                      message: '',
                    });
                  }}
                  className="px-6 py-2.5 bg-[#25352D] text-white text-xs font-medium rounded-sm"
                >
                  {lang === 'ar' ? 'إرسال رسالة جديدة' : 'Send Another Inquiry'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#77766F] mb-1.5">
                      {t.contactPage.name}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full h-11 px-3.5 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm focus:outline-none focus:border-[#B99A65]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#77766F] mb-1.5">
                      {t.contactPage.phone}
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+20 100 ..."
                      className="w-full h-11 px-3.5 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm focus:outline-none focus:border-[#B99A65]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#77766F] mb-1.5">
                      {t.contactPage.email}
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full h-11 px-3.5 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm focus:outline-none focus:border-[#B99A65]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#77766F] mb-1.5">
                      {t.contactPage.inquiryType}
                    </label>
                    <select
                      value={form.inquiryType}
                      onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                      className="w-full h-11 px-3 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm focus:outline-none focus:border-[#B99A65]"
                    >
                      {t.contactPage.inquiryOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#77766F] mb-1.5">
                    {t.contactPage.message}
                  </label>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full p-3.5 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm focus:outline-none focus:border-[#B99A65]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#B99A65] hover:bg-[#a68753] text-white text-sm font-medium rounded-sm transition-colors"
                >
                  {t.contactPage.sendBtn}
                </button>
                <p className="text-[11px] text-[#77766F]">{t.contactPage.demoNote}</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
