import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVER_RANKS, type PageId, type ServerRank } from '../data/content';
import { GENERATED_IMAGES } from '../config/serverConfig';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { RankCard } from '../components/RankCard';

interface RanksPageProps {
  selectedRankIds: Set<string>;
  onSelectRank: (rank: ServerRank) => void;
  onNavigate: (page: PageId) => void;
}

export function RanksPage({ selectedRankIds, onSelectRank, onNavigate }: RanksPageProps) {
  return (
    <div className="animate-page-enter pt-24 pb-20 sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header banner */}
        <div className="grid items-stretch gap-8 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#10111B] lg:grid-cols-12">
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7">
            <p className="text-sm font-medium text-[#B894FF]">Rank Hierarchy</p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Define Your Standing
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#9B9FB4]">
              Six distinct identities spanning Member through Overlord. Every price
              and perk quota below is a transparent placeholder ready to configure
              before Aurasianz opens to the public.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('store')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#9565FF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#824EFF]"
              >
                Open Store Preview
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="text-xs text-[#9B9FB4]">
                No live payments are processed in preview mode
              </span>
            </div>
          </div>
          <div className="relative min-h-[240px] lg:col-span-5">
            <ImageWithFallback
              src={GENERATED_IMAGES.skyKingdom}
              alt="Terraced emerald mountain kingdom built by survival players at dusk"
              fallbackTitle="Aurasianz Kingdoms"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10111B]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#10111B] lg:via-[#10111B]/20 lg:to-transparent" />
          </div>
        </div>

        {/* All 6 rank cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVER_RANKS.map((rank) => (
            <RankCard
              key={rank.id}
              rank={rank}
              isSelected={selectedRankIds.has(rank.id)}
              onAction={onSelectRank}
            />
          ))}
        </div>

        {/* Comparison matrix */}
        <section aria-labelledby="rank-matrix-heading" className="mt-16">
          <div className="mb-6">
            <h2
              id="rank-matrix-heading"
              className="font-display text-2xl font-bold tracking-tight text-white"
            >
              Rank Comparison Overview
            </h2>
            <p className="mt-1 text-sm text-[#9B9FB4]">
              Planned perk slots marked TBD will be finalized before store activation.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#10111B]">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-white/[0.08] bg-[#0C0D16]">
                <tr>
                  <th scope="col" className="px-5 py-4 font-display font-semibold text-[#F4F4F8]">
                    Rank Tier
                  </th>
                  <th scope="col" className="px-5 py-4 font-display font-semibold text-[#F4F4F8]">
                    Prefix Style
                  </th>
                  <th scope="col" className="px-5 py-4 font-display font-semibold text-[#F4F4F8]">
                    Home Limit
                  </th>
                  <th scope="col" className="px-5 py-4 font-display font-semibold text-[#F4F4F8]">
                    Claim Capacity
                  </th>
                  <th scope="col" className="px-5 py-4 font-display font-semibold text-[#F4F4F8]">
                    Cosmetics
                  </th>
                  <th scope="col" className="px-5 py-4 text-right font-display font-semibold text-[#F4F4F8]">
                    Price
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {SERVER_RANKS.map((rank) => (
                  <tr key={rank.id} className="transition-colors hover:bg-white/[0.02]">
                    <td className="px-5 py-4 font-display font-semibold" style={{ color: rank.accentHex }}>
                      {rank.name}
                    </td>
                    <td className="px-5 py-4 text-[#D2D5E6]">{rank.comparison.prefixStyle}</td>
                    <td className="px-5 py-4 text-[#9B9FB4]">{rank.comparison.homeLimit}</td>
                    <td className="px-5 py-4 text-[#9B9FB4]">{rank.comparison.claimBlocks}</td>
                    <td className="px-5 py-4 text-[#9B9FB4]">{rank.comparison.cosmetics}</td>
                    <td className="px-5 py-4 text-right font-mono text-xs text-[#F4F4F8] tabular-nums">
                      {rank.priceLabel}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
