import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight, ArrowUpLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { useLanguage } from '../../context/LanguageContext';
import { PROPERTY_TYPES } from '../../data/properties';
import { getWhatsAppUrl } from '../../utils/formatters';

export default function Footer() {
  const { lang, t, isRTL } = useLanguage();
  const [email, setEmail] = useState('');
  const ArrowIcon = isRTL ? ArrowUpLeft : ArrowUpRight;

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      toast.error(t.contactPage.validationError);
      return;
    }
    toast.success(t.footer.subscribedToast);
    setEmail('');
  };

  const whatsappLink = getWhatsAppUrl(
    '+201008429100',
    lang === 'ar'
      ? 'مرحباً ELITE ESTATES، أرغب في الاستفسار عن العقارات المتاحة.'
      : 'Hello ELITE ESTATES, I would like to inquire about available properties.'
  );

  return (
    <footer className="bg-[#1C2421] text-[#E9E2D7] border-t border-[#25352D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-block text-2xl font-semibold tracking-[0.14em] text-white mb-4"
              style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
            >
              ELITE ESTATES
            </Link>
            <p className="text-sm text-[#E9E2D7]/75 leading-relaxed mb-6 max-w-sm">
              {t.footer.about}
            </p>
            <div className="flex items-center gap-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#25352D] hover:bg-[#B99A65] text-white text-xs font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2.5 rounded-sm border border-[#E9E2D7]/20 hover:border-[#B99A65] text-xs transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2.5 rounded-sm border border-[#E9E2D7]/20 hover:border-[#B99A65] text-xs transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-5">{t.footer.quickLinks}</h3>
            <ul className="space-y-3 text-sm text-[#E9E2D7]/75">
              <li>
                <Link to="/" className="hover:text-[#B99A65] transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#B99A65] transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/properties" className="hover:text-[#B99A65] transition-colors">
                  {t.nav.properties}
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[#B99A65] transition-colors">
                  {t.nav.projects}
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#B99A65] transition-colors">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#B99A65] transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-5">{t.footer.categories}</h3>
            <ul className="space-y-3 text-sm text-[#E9E2D7]/75">
              {PROPERTY_TYPES.slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/properties?type=${cat.id}`}
                    className="hover:text-[#B99A65] transition-colors"
                  >
                    {cat[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-5">{t.footer.contactInfo}</h3>
            <ul className="space-y-3 text-sm text-[#E9E2D7]/75 mb-7">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B99A65] shrink-0 mt-1" />
                <span>{t.contactPage.officeAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B99A65] shrink-0" />
                <a href="tel:+201008429100" dir="ltr" className="hover:text-white tabular-nums">
                  +20 100 842 9100
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B99A65] shrink-0" />
                <a href="mailto:advisory@elite-estates-egypt.example" className="hover:text-white truncate">
                  {t.contactPage.emailValue}
                </a>
              </li>
            </ul>

            <div>
              <h4 className="text-xs font-semibold text-white mb-2">{t.footer.newsletterTitle}</h4>
              <p className="text-xs text-[#E9E2D7]/65 mb-3">{t.footer.newsletterDesc}</p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.footer.newsletterPlaceholder}
                  className="w-full min-w-0 px-3 py-2 text-xs bg-[#25352D] border border-[#E9E2D7]/15 rounded-sm text-white placeholder:text-[#E9E2D7]/45 focus:outline-none focus:border-[#B99A65]"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 bg-[#B99A65] hover:bg-[#B99A65]/90 text-white text-xs font-medium rounded-sm inline-flex items-center gap-1 shrink-0 transition-colors"
                >
                  <span>{t.footer.subscribeBtn}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#E9E2D7]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E9E2D7]/60">
          <p>{t.footer.copyright}</p>
          <p>{t.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
