import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { PageId } from '../data/content';
import { FeaturesSection } from '../components/FeaturesSection';

interface FeaturesPageProps {
  onNavigate: (page: PageId) => void;
  onPlayNow: () => void;
}

export function FeaturesPage({ onNavigate, onPlayNow }: FeaturesPageProps) {
  return (
    <div className="animate-page-enter pt-12 pb-16 sm:pt-16">
      <FeaturesSection compactHeading />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="glass-panel flex flex-col items-start justify-between gap-6 rounded-2xl p-7 sm:flex-row sm:items-center sm:p-9">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold text-white">
              Ready to stake your first claim?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#9B9FB4]">
              Review server rules, copy the Java Edition address, or browse our six
              planned rank tiers ahead of launch.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onPlayNow}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#9565FF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#824EFF]"
            >
              Play Now
            </button>
            <button
              type="button"
              onClick={() => onNavigate('ranks')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#35E6A1]/50"
            >
              View Ranks
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
