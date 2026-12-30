import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMMUNITY_FEED,
  RULES_SECTIONS,
  SERVER_FEATURES,
  SERVER_RANKS,
  SERVER_STATS_PLACEHOLDER,
} from '../data/content';
import {
  addRankToSelection,
  buildDisplayStats,
  filterCommunityFeed,
  filterFeatures,
  filterRuleSections,
  isSafeHttpUrl,
  normalizeServerStatus,
  removeRankFromSelection,
  summarizeStoreSelection,
  validateMinecraftUsername,
  validateSuggestionDraft,
} from './serverLogic';

test('filterFeatures returns all 10 features for "all" and narrows by category', () => {
  assert.equal(filterFeatures(SERVER_FEATURES, 'all').length, 10);
  const econ = filterFeatures(SERVER_FEATURES, 'economy');
  assert.equal(econ.length, 3);
  assert.ok(econ.every((item) => item.category === 'economy'));
});

test('filterRuleSections matches section title and nested rule text cleanly', () => {
  assert.equal(filterRuleSections(RULES_SECTIONS, '').length, 7);
  const griefMatches = filterRuleSections(RULES_SECTIONS, 'grief');
  assert.equal(griefMatches.length, 1);
  assert.equal(griefMatches[0]?.id, 'griefing');

  const noMatches = filterRuleSections(RULES_SECTIONS, 'nonexistent-xyz-term');
  assert.equal(noMatches.length, 0);
});

test('filterCommunityFeed narrows by announcement, event, and update', () => {
  assert.equal(filterCommunityFeed(COMMUNITY_FEED, 'all').length, COMMUNITY_FEED.length);
  const events = filterCommunityFeed(COMMUNITY_FEED, 'event');
  assert.ok(events.length > 0);
  assert.ok(events.every((item) => item.kind === 'event'));
});

test('validateMinecraftUsername enforces Java Edition naming rules', () => {
  assert.equal(validateMinecraftUsername('').valid, false);
  assert.equal(validateMinecraftUsername('ab').valid, false);
  assert.equal(validateMinecraftUsername('this_name_is_way_too_long_123').valid, false);
  assert.equal(validateMinecraftUsername('bad name!').valid, false);
  const valid = validateMinecraftUsername('  Astra_SMP99  ');
  assert.equal(valid.valid, true);
  assert.equal(valid.normalized, 'Astra_SMP99');
  assert.equal(valid.error, null);
});

test('paid ranks start at $5 with a $5 gap between each tier', () => {
  const paid = SERVER_RANKS.filter((r) => !r.isDefault);
  assert.deepEqual(
    paid.map((r) => r.priceNumeric),
    [5, 10, 15, 20, 25],
  );
  assert.deepEqual(
    paid.map((r) => r.priceLabel),
    ['$5', '$10', '$15', '$20', '$25'],
  );
});

test('store selection ignores default Member rank, prevents duplicates, and totals $5-stepped prices', () => {
  const member = SERVER_RANKS.find((r) => r.id === 'member')!;
  const vip = SERVER_RANKS.find((r) => r.id === 'vip')!;
  const emperor = SERVER_RANKS.find((r) => r.id === 'emperor')!;

  let cart = addRankToSelection([], member);
  assert.equal(cart.length, 0);

  cart = addRankToSelection(cart, vip);
  cart = addRankToSelection(cart, vip);
  assert.equal(cart.length, 1);

  cart = addRankToSelection(cart, emperor);
  assert.equal(cart.length, 2);

  const summary = summarizeStoreSelection(cart);
  assert.equal(summary.count, 2);
  assert.equal(summary.hasUnpricedItems, false);
  assert.equal(summary.knownSubtotal, 25);
  assert.equal(summary.formattedTotal, '$25.00');

  cart = removeRankFromSelection(cart, vip.id);
  assert.equal(cart.length, 1);
  assert.equal(cart[0]?.rankId, 'emperor');
});

test('normalizeServerStatus returns demo placeholder when no API is configured', () => {
  const demo = normalizeServerStatus(false, null, '1.21.4');
  assert.equal(demo.mode, 'demo');
  assert.equal(demo.online, null);

  const online = normalizeServerStatus(true, {
    online: true,
    version: '1.21.4',
    players: { online: 42, max: 150 },
  });
  assert.equal(online.mode, 'online');
  assert.equal(online.online, 42);
  assert.equal(online.max, 150);

  const stats = buildDisplayStats(SERVER_STATS_PLACEHOLDER, online);
  assert.equal(stats[0]?.value, '42 / 150');
  assert.equal(stats[0]?.isPlaceholder, false);

  const badPayload = normalizeServerStatus(true, 'invalid');
  assert.equal(badPayload.mode, 'error');
});

test('isSafeHttpUrl accepts only http/https schemes', () => {
  assert.equal(isSafeHttpUrl('https://discord.gg/test'), true);
  assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpUrl(null), false);
});

test('validateSuggestionDraft enforces blueprint bounds and allowlisted categories', () => {
  const bad = validateSuggestionDraft({
    title: 'Hi',
    description: 'short',
    category: 'hack',
    authorName: 'A',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.title);
  assert.ok(bad.errors.description);
  assert.ok(bad.errors.category);
  assert.ok(bad.errors.authorName);

  const good = validateSuggestionDraft({
    title: '  Add Weekly Fishing Tournaments  ',
    description: '  Host a Saturday fishing contest at spawn docks with crate key rewards.  ',
    category: 'events',
    authorName: '  Steve_Builder  ',
  });
  assert.equal(good.valid, true);
  assert.equal(good.sanitized.title, 'Add Weekly Fishing Tournaments');
  assert.equal(good.sanitized.category, 'events');
  assert.equal(good.sanitized.authorName, 'Steve_Builder');
});
