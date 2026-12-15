import { useState } from 'react';
import { Wind } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Nova Aura',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#E6F4FE] via-[#F3FAFF] to-[#D4EEFE] text-[#0369A1] p-6 ${className}`}
      >
        <Wind className="w-8 h-8 text-[#0EA5E9]" aria-hidden="true" />
        <span className="text-sm font-medium text-center text-[#0C4A6E]">{fallbackTitle}</span>
      </div>
    );
  }

  const resolvedSrc = src.startsWith('/')
    ? `${import.meta.env.BASE_URL}${src.slice(1)}`
    : src;

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
