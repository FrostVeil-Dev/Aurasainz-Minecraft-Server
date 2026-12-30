import React from 'react';
import { RefreshCw } from 'lucide-react';
import type { ServerStatItem } from '../data/content';
import type { ServerStatusState } from '../utils/serverLogic';
import { useScrollReveal } from '../utils/useScrollReveal';

interface StatsStripProps {
  stats: ServerStatItem[];
  status: ServerStatusState;
  onRefresh: () => void;
  refreshing: boolean;
}

export function StatsStrip({ stats, status, onRefresh, refreshing }: StatsStripProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      aria-labelledby="server-stats-heading"
      className={`border-y border-white/[0.07] bg-[#10111B]/55 py-12 reveal-item ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="server-stats-heading"
              className="font-display text-2xl font-semibold tracking-tight text-[#F4F4F8]"
            >
              Server Telemetry Overview
            </h2>
            <p className="mt-1 text-sm text-[#9B9FB4]">
              {status.mode === 'demo'
                ? 'Demo placeholders shown until a live Minecraft status API is configured.'
                : status.message}
            </p>
          </div>
          <button
            type="button"
            onClick={onRefresh}
            disabled={refreshing}
            className="inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-lg border border-white/10 bg-[#080910] px-3.5 py-2 text-xs font-medium text-[#F4F4F8] transition-colors hover:border-[#9565FF]/50 disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            {refreshing ? 'Checking status' : 'Check API status'}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col justify-between bg-[#0C0D16] p-6"
            >
              <span className="text-xs font-medium text-[#9B9FB4]">{stat.label}</span>
              <span className="mt-3 font-mono text-2xl font-semibold tracking-tight text-[#F4F4F8] tabular-nums sm:text-3xl">
                {stat.value}
              </span>
              <span className="mt-2.5 text-xs text-[#9B9FB4]/85">{stat.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
