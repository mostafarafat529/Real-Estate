import { MapPin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const DISTRICT_LANDMARKS = {
  'fifth-settlement': {
    ar: ['شارع التسعين الشمالي', 'الجامعة الأمريكية بالقاهرة', 'طريق السويس'],
    en: ['North 90th Axis', 'American University in Cairo', 'Suez Road Corridor'],
    coords: '30.0285° N, 31.4913° E',
  },
  'new-capital': {
    ar: ['النهر الأخضر', 'الحي الدبلوماسي', 'محور بن زايد الجنوبي'],
    en: ['The Green River', 'Diplomatic District', 'Bin Zayed South Axis'],
    coords: '30.0131° N, 31.7375° E',
  },
  'sheikh-zayed': {
    ar: ['وصلة دهشور', 'محور 26 يوليو', 'مطار سفنكس الدولي'],
    en: ['Dahshur Link', '26th of July Corridor', 'Sphinx Int. Airport'],
    coords: '30.0561° N, 30.9722° E',
  },
  october: {
    ar: ['طريق الواحات', 'نادي الجزيرة 6 أكتوبر', 'محور جمال عبد الناصر'],
    en: ['Wahat Road', 'Gezira Club October', 'Gamal Abdel Nasser Axis'],
    coords: '29.9723° N, 30.9410° E',
  },
  shorouk: {
    ar: ['طريق السويس', 'الجامعة البريطانية BUE', 'طريق الإسماعيلية'],
    en: ['Suez Highway', 'British University (BUE)', 'Ismailia Axis'],
    coords: '30.1436° N, 31.6301° E',
  },
  mostakbal: {
    ar: ['طريق الأمل', 'مدينتي', 'بوابة العاصمة الإدارية'],
    en: ['Al-Amal Axis', 'Madinaty Gate', 'New Capital Approach'],
    coords: '30.0882° N, 31.7014° E',
  },
  'north-coast': {
    ar: ['خليج رأس الحكمة', 'طريق الفوكا الجديد', 'مرسى مطروح / العلمين'],
    en: ['Ras El Hekma Bay', 'Fouka Highway', 'New Alamein Axis'],
    coords: '31.1190° N, 27.8714° E',
  },
  'ain-sokhna': {
    ar: ['هضبة الجلالة', 'مارينا اليخوت الدولية', 'طريق الجلالة القاهرة'],
    en: ['Galala Plateau', 'International Yacht Marina', 'Galala–Cairo Highway'],
    coords: '29.4391° N, 32.4810° E',
  },
};

export default function DistrictLocationVisual({ locationId, locationName }) {
  const { lang } = useLanguage();
  const info = DISTRICT_LANDMARKS[locationId] || DISTRICT_LANDMARKS['fifth-settlement'];

  return (
    <div className="bg-white border border-[#E9E2D7] rounded-sm overflow-hidden">
      <div className="relative h-64 bg-[#F8F7F3] overflow-hidden flex items-center justify-center">
        {/* Clean Architectural Cartographic Grid SVG */}
        <svg
          className="absolute inset-0 w-full h-full text-[#25352D]/10"
          viewBox="0 0 800 320"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 80 H800 M0 160 H800 M0 240 H800" stroke="currentColor" strokeWidth="1" />
          <path d="M160 0 V320 M320 0 V320 M480 0 V320 M640 0 V320" stroke="currentColor" strokeWidth="1" />
          <path
            d="M-40 280 Q 220 180 400 160 T 840 60"
            fill="none"
            stroke="#B99A65"
            strokeWidth="2"
            strokeOpacity="0.45"
          />
          <path
            d="M120 0 Q 260 170 520 320"
            fill="none"
            stroke="#25352D"
            strokeWidth="1.5"
            strokeOpacity="0.2"
          />
          <circle cx="400" cy="160" r="68" fill="none" stroke="#B99A65" strokeOpacity="0.35" strokeDasharray="4 4" />
          <circle cx="400" cy="160" r="115" fill="none" stroke="#25352D" strokeOpacity="0.15" />
        </svg>

        <div className="relative z-10 flex flex-col items-center text-center px-4">
          <div className="w-12 h-12 rounded-sm bg-[#25352D] text-[#B99A65] flex items-center justify-center shadow-md mb-3">
            <MapPin className="w-5 h-5" />
          </div>
          <span className="font-display text-xl font-semibold text-[#1C2421]">{locationName}</span>
          <span className="text-xs text-[#77766F] mt-1 tabular-nums" dir="ltr">
            {info.coords}
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-5 bg-white border-t border-[#E9E2D7] flex flex-wrap items-center justify-between gap-3 text-xs text-[#77766F]">
        {info[lang].map((landmark, idx) => (
          <span key={landmark} className="inline-flex items-center gap-2 text-[#1C2421]">
            <span className="text-[#B99A65] font-semibold">0{idx + 1}.</span>
            <span>{landmark}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
