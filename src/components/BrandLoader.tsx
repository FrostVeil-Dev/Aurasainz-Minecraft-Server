import React, { useEffect, useState } from 'react';
import { AurasianzLogoMark } from './Icons';

interface BrandLoaderProps {
  onDone: () => void;
}

/**
 * Brief, polished AURASIANZ crystal loading curtain.
 * Automatically bypassed when ?autostart=1 is present or reduced-motion is preferred.
 */
export function BrandLoader({ onDone }: BrandLoaderProps) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const skip =
      params.get('autostart') === '1' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (skip) {
      onDone();
      return;
    }

    const fadeTimer = window.setTimeout(() => setFading(true), 420);
    const doneTimer = window.setTimeout(() => onDone(), 720);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <div
      role="status"
      aria-label="Loading Aurasianz"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080910] transition-opacity duration-300 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="animate-crest-pulse">
          <AurasianzLogoMark className="h-14 w-14" />
        </div>
        <div className="flex flex-col items-center gap-2.5">
          <span className="font-display text-lg font-semibold tracking-[0.22em] text-[#F4F4F8]">
            AURASIANZ
          </span>
          <div className="relative h-0.5 w-36 overflow-hidden rounded-full bg-white/10">
            <div className="animate-loader-sweep absolute inset-y-0 left-0 w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#9565FF] to-[#35E6A1]" />
          </div>
        </div>
      </div>
    </div>
  );
}
