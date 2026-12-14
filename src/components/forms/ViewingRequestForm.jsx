import { useState } from 'react';
import { Phone, MessageCircle, CalendarCheck, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useLanguage } from '../../context/LanguageContext';
import { getWhatsAppUrl } from '../../utils/formatters';

export default function ViewingRequestForm({ agent, propertyTitle }) {
  const { lang, t } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 8) {
      toast.error(t.contactPage.validationError);
      return;
    }
    setSubmitted(true);
    toast.success(t.contactPage.sentToast);
  };

  const whatsappText =
    lang === 'ar'
      ? `مرحباً ${agent.name.ar}، أرغب في حجز معاينة للعقار: ${propertyTitle}`
      : `Hello ${agent.name.en}, I would like to request a viewing for: ${propertyTitle}`;

  return (
    <div className="bg-white border border-[#E9E2D7] rounded-sm p-6">
      <span className="text-xs font-medium text-[#B99A65] block mb-4">
        {t.property.contactAgent}
      </span>

      {/* Agent Header */}
      <div className="flex items-center gap-3.5 pb-5 mb-5 border-b border-[#E9E2D7]">
        <div className="w-12 h-12 rounded-sm bg-[#25352D] text-[#E9E2D7] flex items-center justify-center font-display text-lg font-semibold shrink-0">
          {agent.initials}
        </div>
        <div className="min-w-0">
          <div className="font-semibold text-base text-[#1C2421] truncate">
            {agent.name[lang]}
          </div>
          <div className="text-xs text-[#77766F] truncate">{agent.role[lang]}</div>
        </div>
      </div>

      {/* Direct Call & WhatsApp */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <a
          href={`tel:${agent.phone.replace(/\s+/g, '')}`}
          className="h-11 px-3 border border-[#25352D] text-[#25352D] hover:bg-[#25352D] hover:text-white rounded-sm text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
        >
          <Phone className="w-4 h-4" />
          <span>{t.property.callNow}</span>
        </a>
        <a
          href={getWhatsAppUrl(agent.phone, whatsappText)}
          target="_blank"
          rel="noopener noreferrer"
          className="h-11 px-3 bg-[#25352D] hover:bg-[#1C2421] text-white rounded-sm text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 text-[#B99A65]" />
          <span>{t.property.whatsapp}</span>
        </a>
      </div>

      {submitted ? (
        <div className="p-5 bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm text-center">
          <CheckCircle2 className="w-8 h-8 text-[#25352D] mx-auto mb-2" />
          <p className="text-sm font-medium text-[#1C2421] mb-1">
            {lang === 'ar' ? 'تم تسجيل طلب المعاينة محلياً' : 'Viewing Request Recorded'}
          </p>
          <p className="text-xs text-[#77766F] mb-4">{t.contactPage.demoNote}</p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setPhone('');
              setDate('');
              setNotes('');
            }}
            className="text-xs font-medium text-[#B99A65] hover:underline"
          >
            {lang === 'ar' ? 'إرسال طلب آخر' : 'Send another request'}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <h3 className="text-sm font-semibold text-[#1C2421] flex items-center gap-2">
            <CalendarCheck className="w-4 h-4 text-[#B99A65]" />
            <span>{t.property.requestViewing}</span>
          </h3>

          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.contactPage.name}
            className="w-full h-11 px-3.5 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm text-[#1C2421] focus:outline-none focus:border-[#B99A65]"
          />

          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.contactPage.phone}
            className="w-full h-11 px-3.5 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm text-[#1C2421] focus:outline-none focus:border-[#B99A65]"
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full h-11 px-3.5 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm text-[#1C2421] focus:outline-none focus:border-[#B99A65]"
          />

          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={t.contactPage.message}
            className="w-full p-3.5 text-sm bg-[#F8F7F3] border border-[#E9E2D7] rounded-sm text-[#1C2421] focus:outline-none focus:border-[#B99A65]"
          />

          <button
            type="submit"
            className="w-full h-11 bg-[#B99A65] hover:bg-[#a68753] text-white text-sm font-medium rounded-sm transition-colors"
          >
            {t.property.requestViewing}
          </button>
          <p className="text-[11px] text-[#77766F] leading-relaxed">{t.contactPage.demoNote}</p>
        </form>
      )}
    </div>
  );
}
