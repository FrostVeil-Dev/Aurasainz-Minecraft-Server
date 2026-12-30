import React, { useMemo, useState } from 'react';
import {
  Box,
  Calendar,
  Coins,
  Compass,
  Crown,
  Repeat,
  Shield,
  Sparkles,
  Store,
  Trophy,
} from 'lucide-react';
import {
  SERVER_FEATURES,
  type FeatureCategory,
  type ServerFeature,
} from '../data/content';
import { GENERATED_IMAGES } from '../config/serverConfig';
import { filterFeatures } from '../utils/serverLogic';
import { ImageWithFallback } from './ImageWithFallback';
import { useScrollReveal } from '../utils/useScrollReveal';

const FEATURE_TABS: { id: FeatureCategory; label: string }[] = [
  { id: 'all', label: 'All Features' },
  { id: 'economy', label: 'Economy' },
  { id: 'progression', label: 'Progression' },
  { id: 'world', label: 'World' },
  { id: 'community', label: 'Community' },
];

function FeatureIcon({ iconKey }: { iconKey: ServerFeature['iconKey'] }) {
  const props = { className: 'h-5 w-5', strokeWidth: 1.75 };
  switch (iconKey) {
    case 'coins':
      return <Coins {...props} />;
    case 'crown':
      return <Crown {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'shield':
      return <Shield {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'repeat':
      return <Repeat {...props} />;
    case 'calendar':
      return <Calendar {...props} />;
    case 'box':
      return <Box {...props} />;
    case 'store':
      return <Store {...props} />;
    case 'trophy':
      return <Trophy {...props} />;
  }
}

interface FeaturesSectionProps {
  compactHeading?: boolean;
}

export function FeaturesSection({ compactHeading = false }: FeaturesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FeatureCategory>('all');
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const visibleFeatures = useMemo(
    () => filterFeatures(SERVER_FEATURES, activeCategory),
    [activeCategory],
  );

  return (
    <section
      id="features-section"
      ref={ref}
      aria-labelledby="features-heading"
      className={`mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 reveal-item ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#35E6A1]">Core Gameplay Pillars</p>
          {compactHeading ? (
            <h1
              id="features-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F8] sm:text-5xl"
            >
              Crafted for Long-Term Survival
            </h1>
          ) : (
            <h2
              id="features-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F8] sm:text-4xl"
            >
              Crafted for Long-Term Survival
            </h2>
          )}
          <p className="mt-3 text-base leading-relaxed text-[#9B9FB4]">
            Every system inside Aurasianz balances progression, creativity, and fair
            competition so your base and fortune hold real value.
          </p>
        </div>

        {/* Interactive segmented filter control */}
        <div
          role="tablist"
          aria-label="Filter server features"
          className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#10111B] p-1"
        >
          {FEATURE_TABS.map((tab) => {
            const selected = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveCategory(tab.id)}
                className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
                  selected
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

      {/* Featured landscape showcases when showing all */}
      {activeCategory === 'all' && (
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#10111B]">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <ImageWithFallback
                src={GENERATED_IMAGES.economyMarket}
                alt="Grand carved basalt survival marketplace hall in Aurasianz"
                fallbackTitle="Citadel Marketplace"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#080910] via-[#080910]/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
              <p className="text-xs font-medium text-[#35E6A1]">01 · Economy</p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-white">
                Player-Driven Grand Market
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#D2D5E6]">
                Trade rare resources, negotiate directly with fellow builders, and
                benchmark values across curated citadel NPC stalls.
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#10111B]">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <ImageWithFallback
                src={GENERATED_IMAGES.enchantingSanctum}
                alt="Amethyst enchanting library chamber with emerald runes"
                fallbackTitle="Arcane Enchanting Sanctum"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#080910] via-[#080910]/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
              <p className="text-xs font-medium text-[#B894FF]">03 · Progression</p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-white">
                Expanded Enchanting Sanctum
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#D2D5E6]">
                Enhance armor, tools, and weapons with balanced custom enchantments
                that reward survival effort without breaking combat fairness.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Clean 10-card balanced feature grid */}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visibleFeatures.map((feature, idx) => {
          const isEmerald = feature.category === 'economy' || feature.category === 'world';
          const spanWide = activeCategory === 'all' && idx >= 8;
          return (
            <article
              key={feature.id}
              className={`glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6 ${
                spanWide ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                      isEmerald
                        ? 'border-[#35E6A1]/25 bg-[#35E6A1]/10 text-[#35E6A1]'
                        : 'border-[#9565FF]/25 bg-[#9565FF]/10 text-[#B894FF]'
                    }`}
                  >
                    <FeatureIcon iconKey={feature.iconKey} />
                  </div>
                  <span className="font-mono text-xs text-[#9B9FB4]/70 tabular-nums">
                    {feature.index}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-[#F4F4F8]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9B9FB4]">
                  {feature.description}
                </p>
              </div>
              <p className="mt-4 border-t border-white/[0.05] pt-3 text-xs capitalize text-[#9B9FB4]/75">
                {feature.category}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
