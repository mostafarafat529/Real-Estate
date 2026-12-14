import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

export default function MasterplanVisual({ zones, projectName }) {
  const { lang } = useLanguage();
  const [activeZone, setActiveZone] = useState(0);

  return (
    <div className="bg-white border border-[#E9E2D7] rounded-sm overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-8 bg-[#1C2421] p-6 sm:p-8 flex items-center justify-center relative">
          <svg
            viewBox="0 0 640 360"
            className="w-full h-auto max-h-[340px]"
            role="img"
            aria-label={projectName}
          >
            {/* Outer Compound Perimeter */}
            <rect
              x="24"
              y="24"
              width="592"
              height="312"
              rx="4"
              fill="#25352D"
              stroke="#B99A65"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            {/* Central Water Lagoon & Park Spine */}
            <path
              d="M 80 180 C 180 130, 320 220, 440 165 C 510 135, 560 175, 580 190"
              fill="none"
              stroke="#B99A65"
              strokeWidth="14"
              strokeLinecap="round"
              strokeOpacity="0.25"
            />
            {/* Zone 0 */}
            <rect
              x="54"
              y="52"
              width="230"
              height="100"
              rx="2"
              fill={activeZone === 0 ? '#B99A65' : '#1C2421'}
              fillOpacity={activeZone === 0 ? '0.35' : '0.65'}
              stroke="#B99A65"
              strokeWidth={activeZone === 0 ? '2' : '1'}
              onClick={() => setActiveZone(0)}
              className="cursor-pointer transition-all"
            />
            {/* Zone 1 */}
            <rect
              x="312"
              y="52"
              width="274"
              height="100"
              rx="2"
              fill={activeZone === 1 ? '#B99A65' : '#1C2421'}
              fillOpacity={activeZone === 1 ? '0.35' : '0.65'}
              stroke="#B99A65"
              strokeWidth={activeZone === 1 ? '2' : '1'}
              onClick={() => setActiveZone(1)}
              className="cursor-pointer transition-all"
            />
            {/* Zone 2 */}
            <rect
              x="54"
              y="214"
              width="290"
              height="94"
              rx="2"
              fill={activeZone === 2 ? '#B99A65' : '#1C2421'}
              fillOpacity={activeZone === 2 ? '0.35' : '0.65'}
              stroke="#B99A65"
              strokeWidth={activeZone === 2 ? '2' : '1'}
              onClick={() => setActiveZone(2)}
              className="cursor-pointer transition-all"
            />
            {/* Zone 3 */}
            <rect
              x="372"
              y="214"
              width="214"
              height="94"
              rx="2"
              fill={activeZone === 3 ? '#B99A65' : '#1C2421'}
              fillOpacity={activeZone === 3 ? '0.35' : '0.65'}
              stroke="#B99A65"
              strokeWidth={activeZone === 3 ? '2' : '1'}
              onClick={() => setActiveZone(3)}
              className="cursor-pointer transition-all"
            />
            <text x="169" y="106" textAnchor="middle" fill="#E9E2D7" fontSize="14" fontWeight="600">
              01
            </text>
            <text x="449" y="106" textAnchor="middle" fill="#E9E2D7" fontSize="14" fontWeight="600">
              02
            </text>
            <text x="199" y="266" textAnchor="middle" fill="#E9E2D7" fontSize="14" fontWeight="600">
              03
            </text>
            <text x="479" y="266" textAnchor="middle" fill="#E9E2D7" fontSize="14" fontWeight="600">
              04
            </text>
          </svg>
        </div>

        <div className="lg:col-span-4 p-6 flex flex-col justify-center space-y-3 bg-[#F8F7F3]">
          <span className="text-xs font-medium text-[#B99A65] mb-1">
            {lang === 'ar' ? 'مناطق المخطط العام' : 'Masterplan Zones'}
          </span>
          {zones.map((zone, idx) => (
            <button
              key={zone}
              type="button"
              onClick={() => setActiveZone(idx)}
              className={`w-full text-start p-3.5 rounded-sm border text-sm transition-colors flex items-center gap-3 ${
                activeZone === idx
                  ? 'bg-[#25352D] border-[#25352D] text-white'
                  : 'bg-white border-[#E9E2D7] text-[#1C2421] hover:border-[#B99A65]'
              }`}
            >
              <span className="font-display font-semibold text-[#B99A65] tabular-nums">
                0{idx + 1}
              </span>
              <span>{zone}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
