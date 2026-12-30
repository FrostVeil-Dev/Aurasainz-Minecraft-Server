import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageId } from '../data/content';
import { SERVER_CONFIG } from '../config/serverConfig';
import { AurasianzLogoMark } from './Icons';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  selectionCount: number;
  onPlayNow: () => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'features', label: 'Features' },
  { id: 'ranks', label: 'Ranks' },
  { id: 'vote', label: 'Vote' },
  { id: 'rules', label: 'Rules' },
  { id: 'community', label: 'Community' },
  { id: 'store', label: 'Store' },
];

export function Navbar({ activePage, onNavigate, selectionCount, onPlayNow }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'glass-nav'
          : 'border-b border-transparent bg-gradient-to-b from-[#080910]/80 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Brand mark & wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-left transition-opacity hover:opacity-90"
          aria-label="AURASIANZ Home"
        >
          <AurasianzLogoMark className="h-7 w-7 shrink-0" />
          <span className="font-display text-lg font-bold tracking-[0.08em] text-[#F4F4F8]">
            {SERVER_CONFIG.name}
          </span>
        </button>

        {/* Zone 2: Primary navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative whitespace-nowrap shrink-0 py-1.5 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'text-white'
                    : 'text-[#9B9FB4] hover:text-white'
                }`}
              >
                {item.label}
                {item.id === 'store' && selectionCount > 0 && (
                  <span className="ml-1.5 font-mono text-xs text-[#35E6A1] tabular-nums">
                    ({selectionCount})
                  </span>
                )}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#9565FF] to-[#35E6A1] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action / mobile toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onPlayNow}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#9565FF] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#824EFF] lg:inline-flex"
          >
            Play Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#10111B]/80 text-[#F4F4F8] transition-colors hover:border-[#9565FF]/50 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated mobile drawer */}
      <div
        id="mobile-navigation-menu"
        className={`overflow-hidden transition-all duration-200 lg:hidden ${
          mobileOpen
            ? 'max-h-[460px] border-t border-white/10 bg-[#080910]/95 opacity-100 backdrop-blur-xl'
            : 'pointer-events-none max-h-0 opacity-0'
        }`}
      >
        <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl px-5 py-4">
          <div className="flex flex-col divide-y divide-white/[0.06]">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between py-2.5 text-left text-base font-medium transition-colors ${
                    isActive ? 'text-[#35E6A1]' : 'text-[#F4F4F8]/90 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === 'store' && selectionCount > 0 && (
                    <span className="font-mono text-xs text-[#35E6A1] tabular-nums">
                      {selectionCount} selected
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}
