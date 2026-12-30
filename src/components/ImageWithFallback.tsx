import React, { useState } from 'react';
import { Mountain } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#10111B] via-[#19152E] to-[#0E1E1D] text-[#9B9FB4] ${className}`}
      >
        <Mountain className="h-8 w-8 text-[#9565FF]/70" strokeWidth={1.5} />
        {fallbackTitle && (
          <span className="px-4 text-center text-xs font-medium text-[#9B9FB4]">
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
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
