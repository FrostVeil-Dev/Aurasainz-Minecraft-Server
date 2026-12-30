import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import {
  SERVER_RANKS,
  SERVER_STATS_PLACEHOLDER,
  type PageId,
  type ServerRank,
} from './data/content';
import { SERVER_CONFIG } from './config/serverConfig';
import {
  addRankToSelection,
  buildDisplayStats,
  isSafeHttpUrl,
  normalizeServerStatus,
  removeRankFromSelection,
  type ServerStatusState,
  type StoreSelectionItem,
} from './utils/serverLogic';
import { BackToTop } from './components/BackToTop';
import { BrandLoader } from './components/BrandLoader';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PlayNowModal } from './components/PlayNowModal';
import { CommunityPage } from './pages/CommunityPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { HomePage } from './pages/HomePage';
import { RanksPage } from './pages/RanksPage';
import { RulesPage } from './pages/RulesPage';
import { StorePage } from './pages/StorePage';
import { VotePage } from './pages/VotePage';

const VALID_PAGES: readonly PageId[] = [
  'home',
  'features',
  'ranks',
  'vote',
  'rules',
  'community',
  'store',
];

const SELECTION_STORAGE_KEY = 'aurasianz_store_selection_v1';

function readInitialPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '').trim().toLowerCase();
  return VALID_PAGES.includes(hash as PageId) ? (hash as PageId) : 'home';
}

function readStoredSelection(): StoreSelectionItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SELECTION_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const hydrated: StoreSelectionItem[] = [];
    for (const item of parsed) {
      const rank = SERVER_RANKS.find((r) => r.id === item?.rankId && !r.isDefault);
      if (rank && !hydrated.some((h) => h.rankId === rank.id)) {
        hydrated.push({
          rankId: rank.id,
          name: rank.name,
          accentHex: rank.accentHex,
          priceLabel: rank.priceLabel,
          priceNumeric: rank.priceNumeric,
          billingLabel: rank.billingLabel,
        });
      }
    }
    return hydrated;
  } catch {
    return [];
  }
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState<PageId>(readInitialPage);
  const [selection, setSelection] = useState<StoreSelectionItem[]>(readStoredSelection);
  const [playModalOpen, setPlayModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [refreshingStatus, setRefreshingStatus] = useState(false);
  const [status, setStatus] = useState<ServerStatusState>(() =>
    normalizeServerStatus(Boolean(SERVER_CONFIG.statusApiEndpoint), null, '1.21.x'),
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(SELECTION_STORAGE_KEY, JSON.stringify(selection));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [selection]);

  useEffect(() => {
    const onHashChange = () => setActivePage(readInitialPage());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleNavigate = useCallback((page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', page === 'home' ? '#home' : `#${page}`);
    }
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  }, []);

  const handleCopyIp = useCallback(async () => {
    const ip = SERVER_CONFIG.serverIp;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(ip);
      } else {
        const temp = document.createElement('textarea');
        temp.value = ip;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
      showToast(`Copied ${ip}`);
    } catch {
      showToast(`Copy manually: ${ip}`);
    }
  }, [showToast]);

  const handleRefreshStatus = useCallback(async () => {
    setRefreshingStatus(true);
    if (!SERVER_CONFIG.statusApiEndpoint || !isSafeHttpUrl(SERVER_CONFIG.statusApiEndpoint)) {
      await new Promise((resolve) => window.setTimeout(resolve, 350));
      setStatus(normalizeServerStatus(false, null, '1.21.x'));
      setRefreshingStatus(false);
      showToast('Status API not configured — showing demo placeholders.');
      return;
    }

    try {
      const response = await fetch(SERVER_CONFIG.statusApiEndpoint, {
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      setStatus(normalizeServerStatus(true, data, '1.21.x'));
      showToast('Server status refreshed.');
    } catch {
      setStatus({
        mode: 'error',
        message: 'Could not reach server status endpoint.',
        online: null,
        max: null,
        version: '1.21.x',
      });
      showToast('Status endpoint unreachable.');
    } finally {
      setRefreshingStatus(false);
    }
  }, [showToast]);

  const handleSelectRank = useCallback(
    (rank: ServerRank) => {
      if (rank.isDefault) {
        setPlayModalOpen(true);
        return;
      }
      setSelection((prev) => addRankToSelection(prev, rank));
      handleNavigate('store');
      showToast(`${rank.name} rank added to store preview.`);
    },
    [handleNavigate, showToast],
  );

  const handleRemoveRank = useCallback(
    (rankId: string) => {
      setSelection((prev) => removeRankFromSelection(prev, rankId));
    },
    [],
  );

  const handleClearSelection = useCallback(() => {
    setSelection([]);
    showToast('Store selection cleared.');
  }, [showToast]);

  const selectedRankIds = useMemo(
    () => new Set(selection.map((item) => item.rankId)),
    [selection],
  );

  const displayStats = useMemo(
    () => buildDisplayStats(SERVER_STATS_PLACEHOLDER, status),
    [status],
  );

  const handleLoaderDone = useCallback(() => setLoading(false), []);

  return (
    <ErrorBoundary>
      <div className="flex min-h-screen flex-col bg-[#080910] text-[#F4F4F8]">
        {loading && <BrandLoader onDone={handleLoaderDone} />}

        <Navbar
          activePage={activePage}
          onNavigate={handleNavigate}
          selectionCount={selection.length}
          onPlayNow={() => setPlayModalOpen(true)}
        />

        <main className="flex-1">
          {activePage === 'home' && (
            <HomePage
              stats={displayStats}
              status={status}
              refreshingStatus={refreshingStatus}
              onRefreshStatus={handleRefreshStatus}
              onCopyIp={handleCopyIp}
              copied={copied}
              onPlayNow={() => setPlayModalOpen(true)}
              onNavigate={handleNavigate}
              selectedRankIds={selectedRankIds}
              onSelectRank={handleSelectRank}
            />
          )}

          {activePage === 'features' && (
            <FeaturesPage
              onNavigate={handleNavigate}
              onPlayNow={() => setPlayModalOpen(true)}
            />
          )}

          {activePage === 'ranks' && (
            <RanksPage
              selectedRankIds={selectedRankIds}
              onSelectRank={handleSelectRank}
              onNavigate={handleNavigate}
            />
          )}

          {activePage === 'store' && (
            <StorePage
              selection={selection}
              onAddRank={(rank) => {
                setSelection((prev) => addRankToSelection(prev, rank));
                showToast(`${rank.name} rank added to selection.`);
              }}
              onRemoveRank={handleRemoveRank}
              onClearSelection={handleClearSelection}
            />
          )}

          {activePage === 'vote' && <VotePage />}

          {activePage === 'rules' && <RulesPage />}

          {activePage === 'community' && <CommunityPage />}
        </main>

        <Footer
          onNavigate={handleNavigate}
          onCopyIp={handleCopyIp}
          copied={copied}
        />

        <PlayNowModal
          open={playModalOpen}
          onClose={() => setPlayModalOpen(false)}
          onCopyIp={handleCopyIp}
          copied={copied}
          onGoRules={() => handleNavigate('rules')}
        />

        <BackToTop />

        {/* Subtle action feedback toast */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl border border-[#35E6A1]/35 bg-[#10111B]/95 px-4 py-2.5 text-xs font-medium text-[#F4F4F8] shadow-xl backdrop-blur-md"
          >
            <Check className="h-3.5 w-3.5 text-[#35E6A1]" />
            <span className="whitespace-nowrap">{toastMessage}</span>
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}
