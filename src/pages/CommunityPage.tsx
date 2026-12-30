import React, { useMemo, useState } from 'react';
import { ArrowRight, CalendarDays, Megaphone, Sparkles } from 'lucide-react';
import { COMMUNITY_FEED, type CommunityItemKind } from '../data/content';
import { GENERATED_IMAGES, SERVER_CONFIG } from '../config/serverConfig';
import { filterCommunityFeed } from '../utils/serverLogic';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { SocialIcon } from '../components/Icons';
import { SuggestionBoxSection } from '../components/SuggestionBoxSection';

type CommunityFilter = 'all' | CommunityItemKind;

const FILTER_TABS: { id: CommunityFilter; label: string }[] = [
  { id: 'all', label: 'All Posts' },
  { id: 'announcement', label: 'Announcements' },
  { id: 'event', label: 'Recent Events' },
  { id: 'update', label: 'Server Updates' },
];

export function CommunityPage() {
  const [filter, setFilter] = useState<CommunityFilter>('all');

  const visibleItems = useMemo(
    () => filterCommunityFeed(COMMUNITY_FEED, filter),
    [filter],
  );

  return (
    <div className="animate-page-enter pt-24 pb-20 sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Hero Discord community card */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#10111B]">
          <ImageWithFallback
            src={GENERATED_IMAGES.communityHall}
            alt="Aurasianz nocturnal Minecraft amphitheater sanctuary under aurora lights"
            fallbackTitle="Aurasianz Community Sanctuary"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080910]/95 via-[#080910]/78 to-[#080910]/35" />

          <div className="relative z-10 max-w-2xl p-8 sm:p-12">
            <p className="text-sm font-medium text-[#35E6A1]">Official Channels</p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Join the Aurasianz Community
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#D2D5E6]">
              Connect with builders, traders, and event hosts inside our Discord hub.
              Receive launch updates, submit suggestions, and follow server changelogs.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={SERVER_CONFIG.discordInviteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl bg-[#9565FF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#824EFF]"
              >
                <SocialIcon id="discord" className="h-4 w-4" />
                Join Discord
                <ArrowRight className="h-4 w-4" />
              </a>
              <span className="text-xs text-[#C9CDE0]">
                Configurable placeholder invite URL
              </span>
            </div>
          </div>
        </div>

        {/* Feed header & filter tabs */}
        <div className="mt-14 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Announcements &amp; Updates
            </h2>
            <p className="mt-1 text-sm text-[#9B9FB4]">
              Sample preview entries until live news publishing begins.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter community posts"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#10111B] p-1"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#9565FF] text-white'
                      : 'text-[#9B9FB4] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Feed grid */}
        {visibleItems.length === 0 ? (
          <div className="glass-panel mt-8 rounded-2xl p-12 text-center">
            <p className="font-display text-lg font-semibold text-white">
              No posts in this category yet
            </p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="mt-4 rounded-lg bg-[#9565FF] px-4 py-2 text-sm font-semibold text-white"
            >
              Show all posts
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => {
              const icon =
                item.kind === 'event' ? (
                  <CalendarDays className="h-4 w-4 text-[#35E6A1]" />
                ) : item.kind === 'update' ? (
                  <Sparkles className="h-4 w-4 text-[#B894FF]" />
                ) : (
                  <Megaphone className="h-4 w-4 text-[#35E6A1]" />
                );
              return (
                <article
                  key={item.id}
                  className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-[#9B9FB4]">
                      <span className="inline-flex items-center gap-1.5 capitalize text-[#D2D5E6]">
                        {icon}
                        {item.kind}
                      </span>
                      <span>{item.dateLabel}</span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9B9FB4]">
                      {item.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-3 text-xs text-[#9B9FB4]">
                    <span>{item.authorLabel}</span>
                    <span>Preview entry</span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-16">
        <SuggestionBoxSection sectionId="community-suggestions" />
      </div>
    </div>
  );
}
