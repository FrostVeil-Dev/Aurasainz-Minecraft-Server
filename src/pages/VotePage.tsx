import React, { useState } from 'react';
import { ExternalLink, Gift, Info } from 'lucide-react';
import { VOTE_REWARD_TIERS, VOTE_SITES, type VoteSite } from '../data/content';

export function VotePage() {
  const [lastSelected, setLastSelected] = useState<VoteSite | null>(null);

  return (
    <div className="animate-page-enter pt-24 pb-20 sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#35E6A1]">Daily Support</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Vote for Aurasianz
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#9B9FB4]">
            Help new Java Edition players discover the realm. Voting sites and rewards
            below are ready to link once official server listings and NuVotifier are
            configured.
          </p>
        </div>

        {/* Honest API placeholder notice */}
        <div className="mt-8 flex items-start gap-3.5 rounded-xl border border-white/12 bg-[#10111B] p-4 text-sm text-[#D2D5E6]">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#35E6A1]" />
          <div>
            <p className="font-semibold text-white">Vote tracking API not connected</p>
            <p className="mt-1 leading-relaxed text-[#9B9FB4]">
              Opening a listing link below will not record a completed vote or issue
              rewards on this site. Connect your real listing URLs and voting webhook
              before going live.
            </p>
          </div>
        </div>

        {/* Feedback when user interacts with a vote card */}
        {lastSelected && (
          <div
            role="status"
            className="mt-6 rounded-xl border border-[#9565FF]/35 bg-[#9565FF]/[0.08] p-4 text-sm text-[#EAE4FF]"
          >
            Selected <span className="font-semibold text-white">{lastSelected.name}</span>.
            Replace its placeholder URL in{' '}
            <code className="font-mono text-xs text-[#35E6A1]">src/data/content.ts</code>{' '}
            once your listing is approved. No vote was marked as submitted.
          </div>
        )}

        {/* Voting sites grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {VOTE_SITES.map((site, idx) => (
            <article
              key={site.id}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-[#9B9FB4]">
                  <span className="font-mono tabular-nums">Site 0{idx + 1}</span>
                  <span>{site.cooldownLabel}</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-semibold text-white">
                  {site.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#9B9FB4]">
                  {site.description}
                </p>

                <div className="mt-5 grid gap-3 border-t border-white/[0.07] pt-4 text-xs sm:grid-cols-2">
                  <div>
                    <span className="block text-[#9B9FB4]">Reward Preview</span>
                    <span className="mt-0.5 block font-medium text-[#35E6A1]">
                      {site.rewardPreview}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[#9B9FB4]">Status</span>
                    <span className="mt-0.5 block font-medium text-[#F4F4F8]">
                      {site.statusLabel}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={site.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setLastSelected(site)}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#9565FF] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#824EFF]"
                >
                  Open Listing
                  <ExternalLink className="h-4 w-4" />
                </a>
                <span className="text-xs text-[#9B9FB4]">Placeholder link</span>
              </div>
            </article>
          ))}
        </div>

        {/* Rewards preview */}
        <section aria-labelledby="vote-rewards-heading" className="mt-16">
          <div className="flex items-center gap-2.5">
            <Gift className="h-5 w-5 text-[#35E6A1]" />
            <h2
              id="vote-rewards-heading"
              className="font-display text-2xl font-bold tracking-tight text-white"
            >
              Planned Rewards Preview
            </h2>
          </div>
          <p className="mt-2 text-sm text-[#9B9FB4]">
            Preview of the reward tiers ready to configure in your server’s rewards plugin.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {VOTE_REWARD_TIERS.map((tier) => (
              <article
                key={tier.id}
                className="rounded-2xl border border-white/[0.08] bg-[#10111B] p-6"
              >
                <p className="text-xs font-medium text-[#B894FF]">{tier.milestone}</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  {tier.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9B9FB4]">
                  {tier.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
