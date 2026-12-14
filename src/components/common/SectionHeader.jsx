export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'start',
  light = false,
  action = null,
}) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-start items-start';
  const titleColor = light ? 'text-white' : 'text-[#1C2421]';
  const subtitleColor = light ? 'text-[#E9E2D7]/85' : 'text-[#77766F]';
  const eyebrowColor = light ? 'text-[#B99A65]' : 'text-[#B99A65]';

  return (
    <div
      className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14 ${
        align === 'center' ? 'md:flex-col md:items-center text-center' : ''
      }`}
    >
      <div className={`max-w-2xl flex flex-col ${alignment}`}>
        {eyebrow && (
          <span className={`text-xs md:text-sm font-medium tracking-wider mb-3 ${eyebrowColor}`}>
            {eyebrow}
          </span>
        )}
        <h2
          className={`font-display text-3xl md:text-4xl lg:text-[42px] font-semibold leading-[1.2] ${titleColor}`}
        >
          {title}
        </h2>
        {subtitle && (
          <p className={`mt-3 text-base leading-relaxed max-w-xl ${subtitleColor}`}>{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
