import { useState } from 'react';
import { Headphones } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  darkFallback?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  darkFallback = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 p-6 text-center ${
          darkFallback
            ? 'bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-zinc-300'
            : 'bg-gradient-to-br from-[#EFEFF1] via-[#E6E6EA] to-[#F4F4F6] text-zinc-600'
        } ${className}`}
        role="img"
        aria-label={alt}
      >
        <Headphones className="h-10 w-10 stroke-[1.5] opacity-70" aria-hidden="true" />
        {fallbackTitle && (
          <span className="text-xs font-medium tracking-wide uppercase opacity-80">
            {fallbackTitle}
          </span>
        )}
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
