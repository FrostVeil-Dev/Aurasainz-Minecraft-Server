import React from 'react';
import type { ServerRank } from '../data/content';

export function AurasianzLogoMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 4L40 16L34 42H14L8 16L24 4Z"
        fill="rgba(149,101,255,0.14)"
        stroke="#9565FF"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M24 10L33 18L29 36H19L15 18L24 10Z"
        fill="rgba(53,230,161,0.1)"
        stroke="#35E6A1"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M24 16V33M18.5 26.5L24 20.5L29.5 26.5"
        stroke="#F4F4F8"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Bespoke Minecraft-inspired geometric SVG crests for each Aurasianz rank tier.
 */
export function RankCrest({
  variant,
  accentHex,
  className = 'w-11 h-11',
}: {
  variant: ServerRank['crestVariant'];
  accentHex: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="4"
        y="4"
        width="40"
        height="40"
        rx="10"
        fill={`${accentHex}16`}
        stroke={`${accentHex}55`}
        strokeWidth="1.5"
      />
      {variant === 'member' && (
        <>
          <path d="M24 13L33 18V30L24 35L15 30V18L24 13Z" stroke={accentHex} strokeWidth="2" strokeLinejoin="round" />
          <path d="M24 13V35M15 18L24 23.5L33 18" stroke={accentHex} strokeOpacity="0.65" strokeWidth="1.5" strokeLinejoin="round" />
        </>
      )}
      {variant === 'vip' && (
        <>
          <path d="M24 11L34 24L24 37L14 24L24 11Z" fill={`${accentHex}24`} stroke={accentHex} strokeWidth="2" strokeLinejoin="round" />
          <path d="M24 17L29 24L24 31L19 24L24 17Z" fill={accentHex} fillOpacity="0.55" />
        </>
      )}
      {variant === 'knight' && (
        <>
          <path d="M24 11L35 16V24C35 30.5 30 35 24 37C18 35 13 30.5 13 24V16L24 11Z" fill={`${accentHex}20`} stroke={accentHex} strokeWidth="2" strokeLinejoin="round" />
          <path d="M24 16V31M18 22H30" stroke="#F4F4F8" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {variant === 'king' && (
        <>
          <path d="M12 31L14.5 16L21 22L24 13L27 22L33.5 16L36 31H12Z" fill={`${accentHex}26`} stroke={accentHex} strokeWidth="2" strokeLinejoin="round" />
          <path d="M13 35H35" stroke={accentHex} strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="26" r="2" fill="#F4F4F8" />
        </>
      )}
      {variant === 'emperor' && (
        <>
          <path d="M24 9L30 17L37 15L34 31H14L11 15L18 17L24 9Z" fill={`${accentHex}28`} stroke={accentHex} strokeWidth="2" strokeLinejoin="round" />
          <path d="M15 35H33" stroke="#35E6A1" strokeWidth="2" strokeLinecap="round" />
          <path d="M24 17L27 23L24 27L21 23L24 17Z" fill="#F4F4F8" />
        </>
      )}
      {variant === 'overlord' && (
        <>
          <path d="M24 9L36 17L33 32L24 38L15 32L12 17L24 9Z" fill={`${accentHex}28`} stroke={accentHex} strokeWidth="2" strokeLinejoin="round" />
          <path d="M24 14L30 22L24 32L18 22L24 14Z" fill="rgba(149,101,255,0.4)" stroke="#F4F4F8" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M16 14L19 18M32 14L29 18" stroke={accentHex} strokeWidth="1.75" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export function SocialIcon({ id, className = 'w-4 h-4' }: { id: 'discord' | 'youtube' | 'tiktok' | 'x'; className?: string }) {
  if (id === 'discord') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09-.01-.02-.04-.03-.07-.03-1.5.26-2.93.71-4.27 1.33-.01 0-.02.01-.03.02-2.72 4.07-3.47 8.03-3.1 11.95 0 .02.01.04.03.05 1.8 1.32 3.53 2.12 5.24 2.65.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.74.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05-.01.07.01.11.09.22.17.33.26.04.03.04.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.04.09.32.61.68 1.19 1.07 1.74.03.01.06.02.09.01 1.72-.53 3.45-1.33 5.25-2.65.02-.01.03-.03.03-.05.44-4.53-.73-8.46-3.1-11.95-.01-.01-.02-.02-.04-.02zM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.84 2.12-1.89 2.12zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.83 2.12-1.89 2.12z" />
      </svg>
    );
  }
  if (id === 'youtube') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42a2.5 2.5 0 0 0-1.76 1.77A26.1 26.1 0 0 0 2 12a26.1 26.1 0 0 0 .42 4.81 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77A26.1 26.1 0 0 0 22 12a26.1 26.1 0 0 0-.42-4.81zM10 15V9l5.2 3L10 15z" />
      </svg>
    );
  }
  if (id === 'tiktok') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.3a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.2 8.2 0 0 0 4.76 1.52V6.8a4.83 4.83 0 0 1-1-.11z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
