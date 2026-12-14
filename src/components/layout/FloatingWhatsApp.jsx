import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getWhatsAppUrl } from '../../utils/formatters';

export default function FloatingWhatsApp() {
  const { lang } = useLanguage();

  const message =
    lang === 'ar'
      ? 'مرحباً فريق ELITE ESTATES، أرغب في التواصل مع مستشار عقاري.'
      : 'Hello ELITE ESTATES, I would like to speak with a property advisor.';

  return (
    <a
      href={getWhatsAppUrl('+201008429100', message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-5 end-5 z-40 w-12 h-12 flex items-center justify-center rounded-sm bg-[#25352D] text-white border border-[#B99A65]/50 shadow-lg hover:bg-[#B99A65] transition-colors"
    >
      <MessageCircle className="w-5 h-5" />
    </a>
  );
}
