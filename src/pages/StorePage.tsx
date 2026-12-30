import React, { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, Lock, ShoppingBag, Trash2 } from 'lucide-react';
import { SERVER_RANKS, type ServerRank } from '../data/content';
import { SERVER_CONFIG } from '../config/serverConfig';
import {
  summarizeStoreSelection,
  validateMinecraftUsername,
  type StoreSelectionItem,
} from '../utils/serverLogic';
import { RankCrest } from '../components/Icons';

interface StorePageProps {
  selection: StoreSelectionItem[];
  onAddRank: (rank: ServerRank) => void;
  onRemoveRank: (rankId: string) => void;
  onClearSelection: () => void;
}

export function StorePage({
  selection,
  onAddRank,
  onRemoveRank,
  onClearSelection,
}: StorePageProps) {
  const [username, setUsername] = useState('');
  const [usernameTouched, setUsernameTouched] = useState(false);
  const [checkoutNotice, setCheckoutNotice] = useState<string | null>(null);

  const selectedIds = useMemo(
    () => new Set(selection.map((item) => item.rankId)),
    [selection],
  );
  const summary = useMemo(() => summarizeStoreSelection(selection), [selection]);
  const validation = useMemo(() => validateMinecraftUsername(username), [username]);

  const handlePrepareCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setUsernameTouched(true);
    setCheckoutNotice(null);

    if (!validation.valid) {
      return;
    }

    if (selection.length === 0) {
      setCheckoutNotice('Select at least one supporter rank before continuing.');
      return;
    }

    setCheckoutNotice(
      `Ready for ${validation.normalized}, but live payments are not enabled yet. Connect a verified payment provider (${SERVER_CONFIG.storeProviderName}) before accepting real orders. No charge was made.`,
    );
  };

  return (
    <div className="animate-page-enter pt-24 pb-20 sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#35E6A1]">Storefront Preview</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            AURASIANZ Ranks Store
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#9B9FB4]">
            Preview the upcoming supporter store layout. Pricing is intentionally left
            as placeholders until final tiers and a secure checkout provider are
            connected—no fake charges or simulated purchases happen here.
          </p>
        </div>

        {/* Integration status notice */}
        <div className="mt-8 flex items-start gap-3.5 rounded-xl border border-[#9565FF]/30 bg-[#9565FF]/[0.07] p-4 text-sm text-[#D8D0FF]">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#B894FF]" />
          <div>
            <p className="font-semibold text-white">Payment provider integration pending</p>
            <p className="mt-1 leading-relaxed text-[#C9CDE0]">
              This storefront is prepared to link with a verified billing provider such
              as Tebex or CraftingStore from your site configuration. Credentials and
              payment secrets are never stored in frontend code.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Rank catalog */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {SERVER_RANKS.map((rank) => {
              const isSelected = selectedIds.has(rank.id);
              return (
                <article
                  key={rank.id}
                  className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
                  style={{
                    borderColor: isSelected ? `${rank.accentHex}80` : undefined,
                  }}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <RankCrest
                        variant={rank.crestVariant}
                        accentHex={rank.accentHex}
                        className="h-11 w-11 shrink-0"
                      />
                      <span className="font-mono text-xs font-medium text-[#9B9FB4] tabular-nums">
                        {rank.priceLabel}
                      </span>
                    </div>
                    <h2
                      className="mt-4 font-display text-xl font-bold"
                      style={{ color: rank.accentHex }}
                    >
                      {rank.name}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#9B9FB4]">
                      {rank.tagline}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4 text-xs text-[#D2D5E6]">
                      {rank.perks.slice(0, 3).map((perk) => (
                        <li key={perk} className="leading-snug">
                          · {perk}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    {rank.isDefault ? (
                      <div className="flex min-h-[42px] items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] px-4 text-xs font-medium text-[#9B9FB4]">
                        Default rank · No purchase needed
                      </div>
                    ) : isSelected ? (
                      <button
                        type="button"
                        onClick={() => onRemoveRank(rank.id)}
                        className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[#35E6A1]/50 bg-[#35E6A1]/10 px-4 text-sm font-semibold text-[#35E6A1] transition-colors hover:bg-[#35E6A1]/20"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        Selected (Remove)
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onAddRank(rank)}
                        className="inline-flex min-h-[42px] w-full items-center justify-center rounded-lg bg-[#9565FF] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#824EFF]"
                      >
                        Add {rank.name}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Selection summary & readiness form */}
          <aside className="lg:col-span-4">
            <div className="glass-panel sticky top-24 rounded-2xl p-6">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="h-5 w-5 text-[#B894FF]" />
                  <h2 className="font-display text-lg font-semibold text-white">
                    Selection Summary
                  </h2>
                </div>
                {selection.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearSelection}
                    className="text-xs font-medium text-[#9B9FB4] hover:text-white"
                  >
                    Clear
                  </button>
                )}
              </div>

              {selection.length === 0 ? (
                <div className="py-10 text-center">
                  <ShoppingBag className="mx-auto h-8 w-8 text-[#9B9FB4]/40" strokeWidth={1.5} />
                  <p className="mt-3 text-sm font-medium text-[#F4F4F8]">
                    Your selection is empty
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#9B9FB4]">
                    Pick any supporter rank on the left to preview the checkout
                    readiness flow.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-white/[0.06] py-2">
                  {selection.map((item) => (
                    <li
                      key={item.rankId}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <div>
                        <p
                          className="font-display text-sm font-semibold"
                          style={{ color: item.accentHex }}
                        >
                          {item.name} Rank
                        </p>
                        <p className="font-mono text-xs text-[#9B9FB4] tabular-nums">
                          {item.priceLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveRank(item.rankId)}
                        aria-label={`Remove ${item.name} rank from selection`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#9B9FB4] transition-colors hover:border-red-400/50 hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-2 flex items-center justify-between border-t border-white/[0.08] pt-4 text-sm">
                <span className="text-[#9B9FB4]">Estimated Total</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {summary.formattedTotal}
                </span>
              </div>

              <form onSubmit={handlePrepareCheckout} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="mc-username-input"
                    className="block text-xs font-medium text-[#D2D5E6]"
                  >
                    Minecraft Java Username
                  </label>
                  <input
                    id="mc-username-input"
                    type="text"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (checkoutNotice) setCheckoutNotice(null);
                    }}
                    onBlur={() => setUsernameTouched(true)}
                    placeholder="e.g. Notch_Player"
                    autoComplete="off"
                    aria-invalid={usernameTouched && !validation.valid}
                    aria-describedby="mc-username-help"
                    className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#080910] px-3.5 py-2.5 font-mono text-sm text-white placeholder-[#686D84] focus:border-[#9565FF] focus:outline-none"
                  />
                  {usernameTouched && !validation.valid ? (
                    <p
                      id="mc-username-help"
                      role="alert"
                      className="mt-1.5 flex items-start gap-1.5 text-xs text-amber-300"
                    >
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{validation.error}</span>
                    </p>
                  ) : (
                    <p id="mc-username-help" className="mt-1.5 text-xs text-[#9B9FB4]">
                      3–16 letters, numbers, or underscores. Case-matched at checkout.
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#9565FF] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#824EFF]"
                >
                  <Lock className="h-4 w-4" />
                  Continue to Payment Setup
                </button>

                {checkoutNotice && (
                  <div
                    role="status"
                    className="rounded-xl border border-[#35E6A1]/30 bg-[#35E6A1]/[0.07] p-3.5 text-xs leading-relaxed text-[#D7FBEF]"
                  >
                    {checkoutNotice}
                  </div>
                )}

                <p className="text-[11px] leading-relaxed text-[#9B9FB4]/80">
                  No payment is processed on this preview site. Live transactions only
                  occur after configuring your verified external payment provider.
                </p>
              </form>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
