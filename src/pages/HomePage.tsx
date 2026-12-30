import React from 'react';
import { ArrowRight, Check, Copy, Play, Users } from 'lucide-react';
import {
  COMMUNITY_FEED,
  SERVER_RANKS,
  type PageId,
  type ServerRank,
  type ServerStatItem,
} from '../data/content';
import { GENERATED_IMAGES, SERVER_CONFIG } from '../config/serverConfig';
import type { ServerStatusState } from '../utils/serverLogic';
import { AmbientParticles } from '../components/AmbientParticles';
import { FeaturesSection } from '../components/FeaturesSection';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { RankCard } from '../components/RankCard';
import { StatsStrip } from '../components/StatsStrip';
import { SuggestionBoxSection } from '../components/SuggestionBoxSection';
import { useScrollReveal } from '../utils/useScrollReveal';

interface HomePageProps {
  stats: ServerStatItem[];
  status: ServerStatusState;
  refreshingStatus: boolean;
  onRefreshStatus: () => void;
  onCopyIp: () => void;
  copied: boolean;
  onPlayNow: () => void;
  onNavigate: (page: PageId) => void;
  selectedRankIds: Set<string>;
  onSelectRank: (rank: ServerRank) => void;
}

export function HomePage({
  stats,
  status,
  refreshingStatus,
  onRefreshStatus,
  onCopyIp,
  copied,
  onPlayNow,
  onNavigate,
  selectedRankIds,
  onSelectRank,
}: HomePageProps) {
  const ranksReveal = useScrollReveal<HTMLElement>();
  const communityReveal = useScrollReveal<HTMLElement>();

  const scrollToFeatures = () => {
    const el = document.getElementById('features-section');
    if (el) {
      const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="animate-page-enter">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[92vh] w-full items-center overflow-hidden bg-[#080910] pt-24 pb-16 sm:pt-28">
        {/* Background artwork */}
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src={GENERATED_IMAGES.hero}
            alt="Floating obsidian and quartz citadel above emerald cliffs under a violet aurora sky in Aurasianz SMP"
            fallbackTitle="AURASIANZ Citadel"
            priority
            className="h-full w-full object-cover object-center"
          />
          {/* Measured dark scrim ensuring WCAG AA readability on both mobile and desktop */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#080910]/96 via-[#080910]/84 to-[#080910]/45 lg:via-[#080910]/72 lg:to-[#080910]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080910] via-transparent to-[#080910]/55" />
          {/* Subtle atmospheric aurora wash */}
          <div
            aria-hidden="true"
            className="animate-aurora pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#9565FF]/20 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="animate-aurora pointer-events-none absolute bottom-10 right-1/4 h-80 w-80 rounded-full bg-[#35E6A1]/12 blur-[120px]"
            style={{ animationDelay: '-6s' }}
          />
        </div>

        <AmbientParticles />

        <div className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="animate-fade-up text-sm font-medium text-[#35E6A1]">
              {SERVER_CONFIG.name} · {SERVER_CONFIG.edition}
            </p>

            <h1
              className="animate-fade-up mt-4 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl"
              style={{ animationDelay: '80ms' }}
            >
              YOUR WORLD. YOUR LEGACY.
            </h1>

            <p
              className="animate-fade-up mt-5 max-w-xl text-base leading-relaxed text-[#C9CDE0] sm:text-lg"
              style={{ animationDelay: '150ms' }}
            >
              Enter Aurasianz. Build your empire, dominate the economy, explore an
              endless world and create your legacy.
            </p>

            {/* Primary CTA pair */}
            <div
              className="animate-fade-up mt-8 flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: '220ms' }}
            >
              <button
                type="button"
                onClick={onPlayNow}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#9565FF] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#824EFF] hover:-translate-y-0.5"
              >
                <Play className="h-4 w-4 fill-current" />
                Play Now
              </button>
              <button
                type="button"
                onClick={scrollToFeatures}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/15 bg-[#10111B]/70 px-6 py-3 text-sm font-semibold text-[#F4F4F8] backdrop-blur-md transition-all duration-150 hover:border-[#35E6A1]/50 hover:bg-[#161826]/85"
              >
                Explore Features
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Server IP & clearly labeled demo player count strip */}
            <div
              className="animate-fade-up mt-10 flex flex-col gap-3 sm:flex-row sm:items-stretch"
              style={{ animationDelay: '290ms' }}
            >
              <button
                type="button"
                onClick={onCopyIp}
                aria-label="Copy Minecraft server IP address"
                className="glass-panel group flex min-h-[58px] items-center justify-between gap-5 rounded-xl px-4 py-3 text-left transition-colors hover:border-[#9565FF]/50 sm:min-w-[270px]"
              >
                <div className="min-w-0">
                  <span className="block text-[11px] font-medium text-[#9B9FB4]">
                    Server Address · {SERVER_CONFIG.isIpPlaceholder ? 'Placeholder' : 'Java IP'}
                  </span>
                  <span className="block truncate font-mono text-sm font-semibold text-white">
                    {SERVER_CONFIG.serverIp}
                  </span>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-[#D2D5E6] transition-colors group-hover:border-[#9565FF]/40 group-hover:text-white">
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#35E6A1]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </span>
              </button>

              <div className="glass-panel flex min-h-[58px] items-center gap-3.5 rounded-xl px-4 py-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#35E6A1]/25 bg-[#35E6A1]/10 text-[#35E6A1]">
                  <Users className="h-4 w-4" />
                </div>
                <div>
                  <span className="block font-mono text-sm font-semibold text-white tabular-nums">
                    {status.mode === 'online'
                      ? `${status.online} / ${status.max} online`
                      : status.mode === 'offline'
                        ? `0 / ${status.max} offline`
                        : '— / — players'}
                  </span>
                  <span className="block text-[11px] text-[#9B9FB4]">
                    {status.mode === 'demo'
                      ? 'Demo placeholder · API not connected'
                      : status.message}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVER STATISTICS STRIP */}
      <StatsStrip
        stats={stats}
        status={status}
        onRefresh={onRefreshStatus}
        refreshing={refreshingStatus}
      />

      {/* ALL 10 FEATURES */}
      <FeaturesSection />

      {/* RANKS PREVIEW */}
      <section
        ref={ranksReveal.ref}
        aria-labelledby="home-ranks-heading"
        className={`border-t border-white/[0.06] bg-[#10111B]/35 py-20 sm:py-24 reveal-item ${
          ranksReveal.isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#B894FF]">Supporter Tiers</p>
              <h2
                id="home-ranks-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F8] sm:text-4xl"
              >
                Six Ranks, One Unified Realm
              </h2>
              <p className="mt-3 text-base text-[#9B9FB4]">
                Member is free on join, with supporter ranks stepping up by $5 from
                VIP ($5) through Overlord ($25). Final perk quotas remain configurable.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('ranks')}
              className="inline-flex w-fit items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#35E6A1] transition-colors hover:text-white"
            >
              Compare All Ranks
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVER_RANKS.map((rank) => (
              <RankCard
                key={rank.id}
                rank={rank}
                isSelected={selectedRankIds.has(rank.id)}
                onAction={onSelectRank}
              />
            ))}
          </div>
        </div>
      </section>

      {/* REALM SHOWCASE & COMMUNITY SPOTLIGHT */}
      <section
        ref={communityReveal.ref}
        aria-labelledby="home-community-heading"
        className={`mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 reveal-item ${
          communityReveal.isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Visual Discord sanctuary card */}
          <div className="relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-2xl border border-white/[0.08] bg-[#10111B] p-7 sm:p-9 lg:col-span-7">
            <ImageWithFallback
              src={GENERATED_IMAGES.communityHall}
              alt="Starry obsidian amphitheater gathering hall under violet and emerald aurora"
              fallbackTitle="Aurasianz Community Amphitheater"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080910]/95 via-[#080910]/55 to-[#080910]/20" />
            <div className="relative z-10 max-w-lg">
              <p className="text-xs font-medium text-[#35E6A1]">Community Hub</p>
              <h2
                id="home-community-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-white"
              >
                Gather on Discord
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#D2D5E6]">
                Coordinate builds, track announcements, report exploits privately, and
                vote on upcoming seasonal events with fellow players.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={SERVER_CONFIG.discordInviteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#9565FF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#824EFF]"
                >
                  Join Discord
                  <ArrowRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('community')}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-white/15 bg-[#080910]/65 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-[#35E6A1]/50"
                >
                  View Updates
                </button>
              </div>
              <p className="mt-3 text-xs text-[#9B9FB4]">
                Invite URL is a configurable placeholder until the official server launches.
              </p>
            </div>
          </div>

          {/* Latest announcements list */}
          <div className="glass-panel flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                <h3 className="font-display text-xl font-semibold text-[#F4F4F8]">
                  Recent Updates
                </h3>
                <button
                  type="button"
                  onClick={() => onNavigate('community')}
                  className="text-xs font-medium text-[#B894FF] hover:text-white"
                >
                  See all
                </button>
              </div>
              <div className="divide-y divide-white/[0.06]">
                {COMMUNITY_FEED.slice(0, 3).map((item) => (
                  <article key={item.id} className="py-4">
                    <div className="flex items-center gap-2 text-xs text-[#9B9FB4]">
                      <span className="capitalize text-[#35E6A1]">{item.kind}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.dateLabel}</span>
                    </div>
                    <h4 className="mt-1.5 font-display text-base font-semibold text-[#F4F4F8]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#9B9FB4]">
                      {item.summary}
                    </p>
                  </article>
                ))}
              </div>
            </div>
            <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs text-[#9B9FB4]/80">
              Preview entries shown until live announcements are published.
            </p>
          </div>
        </div>
      </section>

      {/* COMMUNITY SUGGESTION BOX */}
      <SuggestionBoxSection sectionId="home-suggestions" />
    </div>
  );
}
