import { useState } from 'react';
import { Building2 } from 'lucide-react';

export default function SafeImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle = '',
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#25352D] to-[#1C2421] text-[#E9E2D7] p-6 text-center ${containerClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-8 h-8 text-[#B99A65] mb-2 opacity-80" strokeWidth={1.5} />
        {fallbackTitle && (
          <span className="text-xs tracking-wide opacity-80 line-clamp-2">{fallbackTitle}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
