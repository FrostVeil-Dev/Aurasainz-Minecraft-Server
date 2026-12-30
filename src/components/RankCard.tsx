import React from 'react';
import { Check } from 'lucide-react';
import type { ServerRank } from '../data/content';
import { RankCrest } from './Icons';

interface RankCardProps {
  rank: ServerRank;
  isSelected: boolean;
  onAction: (rank: ServerRank) => void;
  actionLabel?: string;
}

export function RankCard({ rank, isSelected, onAction, actionLabel }: RankCardProps) {
  const defaultLabel = rank.isDefault
    ? 'Included on Join'
    : isSelected
      ? 'Selected in Store'
      : 'Select Rank';

  return (
    <article
      className="glass-panel glass-panel-hover relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-7"
      style={{
        borderColor: isSelected ? `${rank.accentHex}80` : undefined,
      }}
    >
      {/* Subtle top accent gradient line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] opacity-80"
        style={{
          background: `linear-gradient(90deg, transparent, ${rank.accentHex}, transparent)`,
        }}
      />

      <div>
        <div className="flex items-start justify-between gap-4">
          <RankCrest
            variant={rank.crestVariant}
            accentHex={rank.accentHex}
            className="h-12 w-12 shrink-0"
          />
          <span className="font-mono text-xs text-[#9B9FB4] tabular-nums">
            Tier {rank.tierOrder}
          </span>
        </div>

        <h3
          className="mt-5 font-display text-2xl font-bold tracking-tight"
          style={{ color: rank.accentHex }}
        >
          {rank.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#9B9FB4]">{rank.tagline}</p>

        <div className="mt-6 border-y border-white/[0.07] py-4">
          <p className="font-mono text-xl font-semibold text-[#F4F4F8] tabular-nums">
            {rank.priceLabel}
          </p>
          <p className="mt-1 text-xs text-[#9B9FB4]">{rank.billingLabel}</p>
        </div>

        <ul className="mt-6 space-y-3 text-sm text-[#D2D5E6]">
          {rank.perks.map((perk) => (
            <li key={perk} className="flex items-start gap-2.5">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: rank.accentHex }}
                strokeWidth={2.25}
              />
              <span className="leading-snug">{perk}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={() => onAction(rank)}
        className={`mt-8 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-150 ${
          rank.isDefault
            ? 'border border-white/15 bg-white/[0.04] text-[#F4F4F8] hover:bg-white/[0.08]'
            : isSelected
              ? 'bg-[#35E6A1] text-[#080910] hover:bg-[#2AD08F]'
              : 'bg-[#9565FF] text-white hover:bg-[#824EFF]'
        }`}
      >
        {actionLabel ?? defaultLabel}
      </button>
    </article>
  );
}
