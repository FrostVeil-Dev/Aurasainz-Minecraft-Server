import type {
  CommunityFeedItem,
  CommunityItemKind,
  FeatureCategory,
  RuleSection,
  ServerFeature,
  ServerRank,
  ServerStatItem,
} from '../data/content';

export interface MinecraftUsernameValidation {
  valid: boolean;
  normalized: string;
  error: string | null;
}

export interface StoreSelectionItem {
  rankId: string;
  name: string;
  accentHex: string;
  priceLabel: string;
  priceNumeric: number | null;
  billingLabel: string;
}

export interface StoreSummary {
  count: number;
  hasUnpricedItems: boolean;
  knownSubtotal: number;
  formattedTotal: string;
}

export type ServerStatusState =
  | { mode: 'demo'; message: string; online: null; max: null; version: string }
  | { mode: 'loading'; message: string; online: null; max: null; version: string }
  | { mode: 'online'; message: string; online: number; max: number; version: string }
  | { mode: 'offline'; message: string; online: 0; max: number; version: string }
  | { mode: 'error'; message: string; online: null; max: null; version: string };

/**
 * Filter SMP features by category tab.
 */
export function filterFeatures(
  features: readonly ServerFeature[],
  category: FeatureCategory,
): ServerFeature[] {
  if (category === 'all') {
    return [...features];
  }
  return features.filter((item) => item.category === category);
}

/**
 * Filter rule sections and nested rules by a free-text search query.
 * Returns only sections that match the title/description or contain matching rules.
 */
export function filterRuleSections(
  sections: readonly RuleSection[],
  rawQuery: string,
): RuleSection[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return sections.map((section) => ({ ...section, rules: [...section.rules] }));
  }

  const matched: RuleSection[] = [];
  for (const section of sections) {
    const sectionMatches =
      section.title.toLowerCase().includes(query) ||
      section.description.toLowerCase().includes(query);

    if (sectionMatches) {
      matched.push({ ...section, rules: [...section.rules] });
      continue;
    }

    const matchingRules = section.rules.filter(
      (rule) =>
        rule.title.toLowerCase().includes(query) ||
        rule.summary.toLowerCase().includes(query) ||
        rule.penaltyNote.toLowerCase().includes(query),
    );

    if (matchingRules.length > 0) {
      matched.push({ ...section, rules: matchingRules });
    }
  }

  return matched;
}

/**
 * Filter community announcements, events, and server updates.
 */
export function filterCommunityFeed(
  items: readonly CommunityFeedItem[],
  kind: CommunityItemKind | 'all',
): CommunityFeedItem[] {
  if (kind === 'all') {
    return [...items];
  }
  return items.filter((item) => item.kind === kind);
}

/**
 * Validate a Minecraft Java Edition username (3-16 chars, alphanumeric or underscore).
 */
export function validateMinecraftUsername(raw: string): MinecraftUsernameValidation {
  const normalized = raw.trim();
  if (!normalized) {
    return {
      valid: false,
      normalized: '',
      error: 'Enter your Minecraft Java Edition username to prepare your store selection.',
    };
  }
  if (normalized.length < 3 || normalized.length > 16) {
    return {
      valid: false,
      normalized,
      error: 'Java Edition usernames must be between 3 and 16 characters.',
    };
  }
  if (!/^[A-Za-z0-9_]+$/.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'Only letters, numbers, and underscores are allowed in Minecraft usernames.',
    };
  }
  return {
    valid: true,
    normalized,
    error: null,
  };
}

/**
 * Toggle or add a rank to the store preview selection (one rank tier at a time).
 */
export function addRankToSelection(
  current: readonly StoreSelectionItem[],
  rank: ServerRank,
): StoreSelectionItem[] {
  if (rank.isDefault) {
    return [...current];
  }
  if (current.some((item) => item.rankId === rank.id)) {
    return [...current];
  }
  return [
    ...current,
    {
      rankId: rank.id,
      name: rank.name,
      accentHex: rank.accentHex,
      priceLabel: rank.priceLabel,
      priceNumeric: rank.priceNumeric,
      billingLabel: rank.billingLabel,
    },
  ];
}

export function removeRankFromSelection(
  current: readonly StoreSelectionItem[],
  rankId: string,
): StoreSelectionItem[] {
  return current.filter((item) => item.rankId !== rankId);
}

/**
 * Summarize selected store ranks without fabricating missing prices.
 */
export function summarizeStoreSelection(items: readonly StoreSelectionItem[]): StoreSummary {
  let knownSubtotal = 0;
  let hasUnpricedItems = false;

  for (const item of items) {
    if (typeof item.priceNumeric === 'number' && Number.isFinite(item.priceNumeric)) {
      knownSubtotal += item.priceNumeric;
    } else {
      hasUnpricedItems = true;
    }
  }

  let formattedTotal = 'Free';
  if (items.length === 0) {
    formattedTotal = 'No selection';
  } else if (hasUnpricedItems && knownSubtotal === 0) {
    formattedTotal = 'Price TBD';
  } else if (hasUnpricedItems) {
    formattedTotal = `$${knownSubtotal.toFixed(2)} + TBD items`;
  } else {
    formattedTotal = `$${knownSubtotal.toFixed(2)}`;
  }

  return {
    count: items.length,
    hasUnpricedItems,
    knownSubtotal,
    formattedTotal,
  };
}

/**
 * Normalize a future live server-status API response safely.
 */
export function normalizeServerStatus(
  apiConfigured: boolean,
  payload: unknown,
  fallbackVersion = '1.21.x',
): ServerStatusState {
  if (!apiConfigured) {
    return {
      mode: 'demo',
      message: 'Demo data · Live server status API not connected',
      online: null,
      max: null,
      version: fallbackVersion,
    };
  }

  if (!payload || typeof payload !== 'object') {
    return {
      mode: 'error',
      message: 'Unable to parse status response from server API.',
      online: null,
      max: null,
      version: fallbackVersion,
    };
  }

  const record = payload as Record<string, unknown>;
  const onlineFlag = record.online === true;
  const players =
    record.players && typeof record.players === 'object'
      ? (record.players as Record<string, unknown>)
      : null;

  const maxCount =
    typeof players?.max === 'number' && Number.isFinite(players.max) && players.max >= 0
      ? Math.floor(players.max)
      : 0;
  const onlineCount =
    typeof players?.online === 'number' && Number.isFinite(players.online) && players.online >= 0
      ? Math.floor(players.online)
      : 0;
  const version =
    typeof record.version === 'string' && record.version.trim().length > 0
      ? record.version.trim()
      : fallbackVersion;

  if (!onlineFlag) {
    return {
      mode: 'offline',
      message: 'Server currently unreachable or offline',
      online: 0,
      max: maxCount,
      version,
    };
  }

  return {
    mode: 'online',
    message: 'Live player status',
    online: onlineCount,
    max: maxCount,
    version,
  };
}

/**
 * Build display stat cards reflecting current status state honestly.
 */
export function buildDisplayStats(
  baseStats: readonly ServerStatItem[],
  status: ServerStatusState,
): ServerStatItem[] {
  return baseStats.map((stat) => {
    if (stat.id === 'online-players' && status.mode === 'online') {
      return {
        ...stat,
        value: `${status.online} / ${status.max}`,
        note: 'Live server feed',
        isPlaceholder: false,
      };
    }
    if (stat.id === 'online-players' && status.mode === 'offline') {
      return {
        ...stat,
        value: `0 / ${status.max}`,
        note: 'Server offline',
        isPlaceholder: false,
      };
    }
    if (stat.id === 'server-version' && status.mode === 'online') {
      return {
        ...stat,
        value: status.version,
        note: 'Reported by server API',
        isPlaceholder: false,
      };
    }
    return { ...stat };
  });
}

/**
 * Check if a URL is a real external HTTPS link suitable for safe navigation.
 */
export function isSafeHttpUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
