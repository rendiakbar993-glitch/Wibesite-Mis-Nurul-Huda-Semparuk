import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAF5EF] via-[#F4F9F6] to-[#FEF6E0] text-[#065F46] p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-xl bg-[#057A55]/10 flex items-center justify-center mb-3">
          <BookOpen className="w-6 h-6 text-[#057A55]" aria-hidden="true" />
        </div>
        <p className="font-display font-semibold text-sm text-[#16241D]">
          {fallbackLabel || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
