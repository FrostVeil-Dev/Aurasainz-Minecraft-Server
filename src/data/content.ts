export type PageId =
  | 'home'
  | 'features'
  | 'ranks'
  | 'vote'
  | 'rules'
  | 'community'
  | 'store';

export type FeatureCategory = 'all' | 'economy' | 'progression' | 'world' | 'community';

export interface ServerFeature {
  id: string;
  index: string;
  title: string;
  description: string;
  detail: string;
  category: Exclude<FeatureCategory, 'all'>;
  iconKey:
    | 'coins'
    | 'crown'
    | 'sparkles'
    | 'shield'
    | 'compass'
    | 'repeat'
    | 'calendar'
    | 'box'
    | 'store'
    | 'trophy';
  featured?: boolean;
  imageUrl?: string;
}

export interface ServerRank {
  id: string;
  name: string;
  tierOrder: number;
  tagline: string;
  accentHex: string;
  glowRgba: string;
  priceLabel: string;
  priceNumeric: number | null;
  billingLabel: string;
  isDefault?: boolean;
  crestVariant: 'member' | 'vip' | 'king' | 'knight' | 'emperor' | 'overlord';
  perks: string[];
  comparison: {
    prefixStyle: string;
    homeLimit: string;
    claimBlocks: string;
    chatColor: string;
    cosmetics: string;
    priorityQueue: string;
  };
}

export interface ServerStatItem {
  id: string;
  label: string;
  value: string;
  note: string;
  isPlaceholder: boolean;
}

export interface RuleEntry {
  id: string;
  title: string;
  summary: string;
  penaltyNote: string;
}

export interface RuleSection {
  id: string;
  number: string;
  title: string;
  description: string;
  rules: RuleEntry[];
}

export interface VoteSite {
  id: string;
  name: string;
  description: string;
  cooldownLabel: string;
  rewardPreview: string;
  href: string;
  isPlaceholder: boolean;
  statusLabel: string;
}

export interface VoteRewardTier {
  id: string;
  milestone: string;
  title: string;
  description: string;
}

export type CommunityItemKind = 'announcement' | 'event' | 'update';

export interface CommunityFeedItem {
  id: string;
  kind: CommunityItemKind;
  title: string;
  dateLabel: string;
  summary: string;
  authorLabel: string;
  isPlaceholder: boolean;
}

export const SERVER_STATS_PLACEHOLDER: ServerStatItem[] = [
  {
    id: 'online-players',
    label: 'Online Players',
    value: '— / —',
    note: 'Demo placeholder · Connect status API',
    isPlaceholder: true,
  },
  {
    id: 'registered-players',
    label: 'Registered Players',
    value: 'TBD',
    note: 'Sample slot · Live database pending',
    isPlaceholder: true,
  },
  {
    id: 'server-uptime',
    label: 'Server Uptime',
    value: 'TBD',
    note: 'Sample slot · Monitoring API pending',
    isPlaceholder: true,
  },
  {
    id: 'server-version',
    label: 'Java Version',
    value: '1.21.x',
    note: 'Configurable target · Confirm at launch',
    isPlaceholder: true,
  },
];

export const SERVER_FEATURES: ServerFeature[] = [
  {
    id: 'custom-economy',
    index: '01',
    title: 'Custom Economy',
    description:
      'A player-driven survival marketplace shaped by supply, demand, and balanced server sinks.',
    detail:
      'Build wealth through gathering, crafting, and trade rather than bloated inflation loops. Economy parameters stay tuned to keep early and veteran progression rewarding.',
    category: 'economy',
    iconKey: 'coins',
    featured: true,
  },
  {
    id: 'player-ranks',
    index: '02',
    title: 'Player Ranks',
    description:
      'Six distinct rank tiers offering cosmetics, convenience perks, and recognizable in-game prestige.',
    detail:
      'From Member through Overlord, rank tiers are structured transparently so perks remain configurable before launch.',
    category: 'progression',
    iconKey: 'crown',
  },
  {
    id: 'custom-enchantments',
    index: '03',
    title: 'Custom Enchantments',
    description:
      'Expanded gear enhancements designed to complement vanilla survival combat and resource gathering.',
    detail:
      'Discover specialized utility and combat enchants through balanced progression paths without overwhelming the core Minecraft loop.',
    category: 'progression',
    iconKey: 'sparkles',
    featured: true,
  },
  {
    id: 'land-protection',
    index: '04',
    title: 'Land Protection',
    description:
      'Intuitive claim boundaries keep your builds, farms, and storage vaults safeguarded from griefing.',
    detail:
      'Manage trusted builders with granular permission controls while keeping expansion costs tied directly to survival play.',
    category: 'world',
    iconKey: 'shield',
  },
  {
    id: 'random-teleportation',
    index: '05',
    title: 'Random Teleportation',
    description:
      'Jump straight into unexplored terrain to stake out fresh biomes and quiet mountain valleys.',
    detail:
      'Avoid overcrowded spawn rings and settle wherever inspires your next survival base or town project.',
    category: 'world',
    iconKey: 'compass',
  },
  {
    id: 'player-trading',
    index: '06',
    title: 'Player Trading',
    description:
      'Safe trade windows help players exchange rare items, enchanted gear, and currency cleanly.',
    detail:
      'Dual-confirmation interfaces reduce trade misunderstandings and support scam-prevention moderation.',
    category: 'economy',
    iconKey: 'repeat',
  },
  {
    id: 'custom-events',
    index: '07',
    title: 'Custom Events',
    description:
      'Scheduled seasonal builds, community challenges, and competitive tournaments run with staff oversight.',
    detail:
      'Bring builders, explorers, and PvP contenders together around rotating activities announced via Discord.',
    category: 'community',
    iconKey: 'calendar',
  },
  {
    id: 'crates-and-rewards',
    index: '08',
    title: 'Crates and Rewards',
    description:
      'Reward keys tied to voting milestones, community events, and regular survival participation.',
    detail:
      'Transparent reward tables let players preview possible drops before opening any crate.',
    category: 'progression',
    iconKey: 'box',
  },
  {
    id: 'npc-shops',
    index: '09',
    title: 'NPC Shops',
    description:
      'Curated hub merchants inside the citadel market for essential blocks, tools, and seasonal goods.',
    detail:
      'Fixed reference pricing anchors the wider economy while leaving room for player-run trade to flourish.',
    category: 'economy',
    iconKey: 'store',
  },
  {
    id: 'competitive-leaderboards',
    index: '10',
    title: 'Competitive Leaderboards',
    description:
      'Track top balances, playtime milestones, and event standings once live telemetry is connected.',
    detail:
      'Designed to highlight consistent survival builders, merchants, and tournament champions cleanly.',
    category: 'community',
    iconKey: 'trophy',
  },
];

export const SERVER_RANKS: ServerRank[] = [
  {
    id: 'member',
    name: 'Member',
    tierOrder: 1,
    tagline: 'Every survivor begins here with full access to core SMP gameplay.',
    accentHex: '#94A3B8',
    glowRgba: 'rgba(148, 163, 184, 0.22)',
    priceLabel: 'Free (Default)',
    priceNumeric: 0,
    billingLabel: 'Included on join',
    isDefault: true,
    crestVariant: 'member',
    perks: [
      'Full access to survival world and spawn citadel',
      'Land claim and trusted builder permissions (exact quota TBD)',
      'Access to player trading and NPC market stalls',
      'Eligible for vote reward milestones and public events',
    ],
    comparison: {
      prefixStyle: 'Member (Slate)',
      homeLimit: 'Standard (TBD)',
      claimBlocks: 'Starter (TBD)',
      chatColor: 'Default white',
      cosmetics: 'Basic access',
      priorityQueue: 'Standard',
    },
  },
  {
    id: 'vip',
    name: 'VIP',
    tierOrder: 2,
    tagline: 'Refined starter supporter tier with clean chat identity and QoL slots.',
    accentHex: '#35E6A1',
    glowRgba: 'rgba(53, 230, 161, 0.24)',
    priceLabel: 'Price TBD',
    priceNumeric: null,
    billingLabel: 'Placeholder · Set at launch',
    crestVariant: 'vip',
    perks: [
      'Distinct emerald VIP name prefix (final format TBD)',
      'Expanded personal home waypoints (exact count TBD)',
      'Bonus claim block allowance (configurable before launch)',
      'Supporter badge on Discord once role-sync is enabled',
    ],
    comparison: {
      prefixStyle: 'VIP (Emerald)',
      homeLimit: 'Expanded (TBD)',
      claimBlocks: 'Tier 2 (TBD)',
      chatColor: 'Clean highlight',
      cosmetics: 'Tier 2 (TBD)',
      priorityQueue: 'Planned (TBD)',
    },
  },
  {
    id: 'knight',
    name: 'Knight',
    tierOrder: 3,
    tagline: 'Steadfast defender tier built for dedicated builders and explorers.',
    accentHex: '#38BDF8',
    glowRgba: 'rgba(56, 189, 248, 0.24)',
    priceLabel: 'Price TBD',
    priceNumeric: null,
    billingLabel: 'Placeholder · Set at launch',
    crestVariant: 'knight',
    perks: [
      'Steel-blue Knight chat prefix and tab-list accent (TBD)',
      'Includes core supporter perks from lower configured tiers',
      'Additional claim expansion and home waypoints (finalized pre-launch)',
      'Selected armor trim or trail cosmetics (to be confirmed)',
    ],
    comparison: {
      prefixStyle: 'Knight (Azure)',
      homeLimit: 'Tier 3 (TBD)',
      claimBlocks: 'Tier 3 (TBD)',
      chatColor: 'Styled accent',
      cosmetics: 'Tier 3 (TBD)',
      priorityQueue: 'Planned (TBD)',
    },
  },
  {
    id: 'king',
    name: 'King',
    tierOrder: 4,
    tagline: 'Commanding royal identity for ambitious kingdoms and guild leaders.',
    accentHex: '#F59E0B',
    glowRgba: 'rgba(245, 158, 11, 0.24)',
    priceLabel: 'Price TBD',
    priceNumeric: null,
    billingLabel: 'Placeholder · Set at launch',
    crestVariant: 'king',
    perks: [
      'Amber-gold King prefix and crest styling (final format TBD)',
      'Higher configured limits for land claims and homes (TBD)',
      'Access to curated royal cosmetic sets once finalized',
      'Configurable market listing or auction slots (pending setup)',
    ],
    comparison: {
      prefixStyle: 'King (Gold)',
      homeLimit: 'Tier 4 (TBD)',
      claimBlocks: 'Tier 4 (TBD)',
      chatColor: 'Gold accent',
      cosmetics: 'Tier 4 (TBD)',
      priorityQueue: 'Planned (TBD)',
    },
  },
  {
    id: 'emperor',
    name: 'Emperor',
    tierOrder: 5,
    tagline: 'Prestige violet tier crafted for veteran patrons shaping the realm.',
    accentHex: '#9565FF',
    glowRgba: 'rgba(149, 101, 255, 0.28)',
    priceLabel: 'Price TBD',
    priceNumeric: null,
    billingLabel: 'Placeholder · Set at launch',
    crestVariant: 'emperor',
    perks: [
      'Electric-violet Emperor prefix across chat and tab list (TBD)',
      'Generous land claim capacity tailored for large projects (TBD)',
      'Expanded cosmetic wardrobe and particle profiles (to be confirmed)',
      'Early announcements access in community Discord channels',
    ],
    comparison: {
      prefixStyle: 'Emperor (Violet)',
      homeLimit: 'Tier 5 (TBD)',
      claimBlocks: 'Tier 5 (TBD)',
      chatColor: 'Violet accent',
      cosmetics: 'Tier 5 (TBD)',
      priorityQueue: 'Planned (TBD)',
    },
  },
  {
    id: 'overlord',
    name: 'Overlord',
    tierOrder: 6,
    tagline: 'The pinnacle Aurasianz patron identity in deep amethyst and rose-gold.',
    accentHex: '#EC4899',
    glowRgba: 'rgba(236, 72, 153, 0.26)',
    priceLabel: 'Price TBD',
    priceNumeric: null,
    billingLabel: 'Placeholder · Set at launch',
    crestVariant: 'overlord',
    perks: [
      'Signature Overlord gradient emblem and prestige prefix (TBD)',
      'Highest configurable home waypoints and claim allowance (TBD)',
      'Full supporter cosmetic pool once seasonal assets ship',
      'Direct patron feedback channel with server leadership (planned)',
    ],
    comparison: {
      prefixStyle: 'Overlord (Amethyst)',
      homeLimit: 'Maximum (TBD)',
      claimBlocks: 'Maximum (TBD)',
      chatColor: 'Signature style',
      cosmetics: 'Full pool (TBD)',
      priorityQueue: 'Planned (TBD)',
    },
  },
];

export const RULES_SECTIONS: RuleSection[] = [
  {
    id: 'general-conduct',
    number: '01',
    title: 'General Conduct',
    description:
      'Keep Aurasianz respectful, welcoming, and fair for every player across survival worlds and community channels.',
    rules: [
      {
        id: 'gc-1',
        title: 'Respect all players and staff',
        summary:
          'Treat everyone with basic courtesy. Harassment, targeted bullying, hate speech, and persistent provocation are prohibited.',
        penaltyNote: 'Warning to permanent ban depending on severity',
      },
      {
        id: 'gc-2',
        title: 'No impersonation or deceptive accounts',
        summary:
          'Do not impersonate staff members, content creators, or other players, and avoid creating alternate accounts to evade punishments.',
        penaltyNote: 'Immediate suspension or ban',
      },
      {
        id: 'gc-3',
        title: 'Follow staff direction during events',
        summary:
          'Staff rulings maintain fair play during disputes and scheduled competitions. Appeals may be opened calmly through official channels.',
        penaltyNote: 'Event removal or temporary restriction',
      },
    ],
  },
  {
    id: 'pvp',
    number: '02',
    title: 'PvP',
    description:
      'Combat is meant to stay competitive, consensual where required, and free from unfair ambushes.',
    rules: [
      {
        id: 'pvp-1',
        title: 'Respect PvP zones and consent rules',
        summary:
          'Keep active combat inside designated arenas, event grounds, or mutually agreed duels unless seasonal wilderness rules specify otherwise.',
        penaltyNote: 'Item rollback and temporary suspension',
      },
      {
        id: 'pvp-2',
        title: 'No teleport trapping or spawn camping',
        summary:
          'Luring players via teleport requests into lethal traps or repeatedly killing freshly spawned players is not allowed.',
        penaltyNote: 'Inventory restoration and ban escalation',
      },
      {
        id: 'pvp-3',
        title: 'No combat logging',
        summary:
          'Disconnecting intentionally to avoid death during an active fight violates fair combat expectations.',
        penaltyNote: 'Forfeited encounter or suspension',
      },
    ],
  },
  {
    id: 'griefing',
    number: '03',
    title: 'Griefing',
    description:
      'Protect the time and creativity players invest into building kingdoms, towns, and farms.',
    rules: [
      {
        id: 'gr-1',
        title: 'Never destroy or deface claimed or active builds',
        summary:
          'Breaking blocks, pouring lava, flooding land, or placing disruptive structures near another player’s build is strictly forbidden.',
        penaltyNote: 'Rollback and ban',
      },
      {
        id: 'gr-2',
        title: 'No stealing from player containers',
        summary:
          'Unclaimed does not mean abandoned. Taking items from chests, barrels, or farms that clearly belong to someone else counts as theft.',
        penaltyNote: 'Item confiscation and suspension',
      },
      {
        id: 'gr-3',
        title: 'Avoid terrain scarring around spawn and bases',
        summary:
          'Clean up temporary pillar towers, stray cobble boxes, and unfinished lag-inducing redstone near shared roads.',
        penaltyNote: 'Cleanup notice or staff removal',
      },
    ],
  },
  {
    id: 'hacking',
    number: '04',
    title: 'Hacking and Unfair Advantages',
    description:
      'Every survivor should progress using legitimate skill and approved client utilities.',
    rules: [
      {
        id: 'hk-1',
        title: 'Zero tolerance for hacked clients and combat cheats',
        summary:
          'Kill aura, reach, flight, speed, auto-totem, aim assist, and similar unfair modifications are permanently banned.',
        penaltyNote: 'Immediate permanent ban',
      },
      {
        id: 'hk-2',
        title: 'No x-ray packs or automated mining bots',
        summary:
          'Resource packs, mods, or macros that expose hidden ores, automate farming/mining, or bypass AFK limits break the economy.',
        penaltyNote: 'Balance wipe and ban',
      },
      {
        id: 'hk-3',
        title: 'Approved visual and performance mods only',
        summary:
          'Standard optimization tools, shaders, and cosmetic accessibility mods are fine when they reveal no hidden gameplay information.',
        penaltyNote: 'Ask staff before using unfamiliar mods',
      },
    ],
  },
  {
    id: 'exploits',
    number: '05',
    title: 'Exploits',
    description:
      'Help keep the server economy and technical stability intact by reporting bugs responsibly.',
    rules: [
      {
        id: 'ex-1',
        title: 'Do not duplicate items or abuse economy glitches',
        summary:
          'Duplication glitches, price loops, and unintended command interactions must never be used for personal gain.',
        penaltyNote: 'Economy wipe and severe ban',
      },
      {
        id: 'ex-2',
        title: 'Report discovered bugs promptly',
        summary:
          'Players who disclose critical exploits privately via Discord tickets help protect the entire community.',
        penaltyNote: 'Responsible reporters are not penalized',
      },
      {
        id: 'ex-3',
        title: 'No intentional server lag machines',
        summary:
          'Chunk loaders, runaway entity farms, and clock circuits engineered to degrade server TPS are prohibited.',
        penaltyNote: 'Structure removal and suspension',
      },
    ],
  },
  {
    id: 'chat-behaviour',
    number: '06',
    title: 'Chat Behaviour',
    description:
      'Readable, calm chat keeps trading, teamwork, and community banter enjoyable.',
    rules: [
      {
        id: 'ch-1',
        title: 'No spam, flooding, or excessive caps',
        summary:
          'Avoid repeating messages rapidly, flooding trade chat, or posting disruptive character walls.',
        penaltyNote: 'Mute escalation',
      },
      {
        id: 'ch-2',
        title: 'No unauthorized advertising or phishing links',
        summary:
          'Do not promote rival server IPs, referral spam, or suspicious external downloads anywhere in public or private chat.',
        penaltyNote: 'Mute to permanent ban',
      },
      {
        id: 'ch-3',
        title: 'Keep conversations PG-13 and respectful',
        summary:
          'Avoid explicit content, real-world doxxing, and heated personal arguments in global channels.',
        penaltyNote: 'Immediate removal and moderation review',
      },
    ],
  },
  {
    id: 'trading-and-scamming',
    number: '07',
    title: 'Trading and Scamming',
    description:
      'Player commerce thrives on trust, transparent item verification, and documented agreements.',
    rules: [
      {
        id: 'tr-1',
        title: 'Honor agreed trade terms',
        summary:
          'Bait-and-switch offers, deliberately mislabeled items, and refusing to deliver promised payment after receipt are prohibited.',
        penaltyNote: 'Forced reversal and suspension',
      },
      {
        id: 'tr-2',
        title: 'Use official trade interfaces for high-value deals',
        summary:
          'Avoid dropping valuables loosely on the ground. Record or screenshot clear terms for commissioned builds or loans.',
        penaltyNote: 'Required for dispute review',
      },
      {
        id: 'tr-3',
        title: 'No real-money trading (RMT)',
        summary:
          'Buying or selling in-game currency, claims, or items for outside money or gift cards is not permitted.',
        penaltyNote: 'Permanent ban for involved parties',
      },
    ],
  },
];

export const VOTE_SITES: VoteSite[] = [
  {
    id: 'vote-site-1',
    name: 'MinecraftServers.org',
    description: 'Daily server listing vote slot ready for your verified listing URL.',
    cooldownLabel: 'Every 24 hours',
    rewardPreview: 'Vote Crate Key · Currency Placeholder',
    href: 'https://minecraftservers.org/',
    isPlaceholder: true,
    statusLabel: 'Pending API integration',
  },
  {
    id: 'vote-site-2',
    name: 'TopMinecraftServers',
    description: 'Secondary directory slot configurable with Votifier / NuVotifier listener.',
    cooldownLabel: 'Every 24 hours',
    rewardPreview: 'Vote Crate Key · Bonus XP Placeholder',
    href: 'https://topminecraftservers.org/',
    isPlaceholder: true,
    statusLabel: 'Pending API integration',
  },
  {
    id: 'vote-site-3',
    name: 'Planet Minecraft',
    description: 'Community showcase and server discovery listing placeholder.',
    cooldownLabel: 'Every 24 hours',
    rewardPreview: 'Vote Crate Key · Claim Blocks Placeholder',
    href: 'https://www.planetminecraft.com/',
    isPlaceholder: true,
    statusLabel: 'Pending API integration',
  },
  {
    id: 'vote-site-4',
    name: 'Minecraft-MP',
    description: 'Additional daily vote portal ready to bind to your server listing ID.',
    cooldownLabel: 'Every 24 hours',
    rewardPreview: 'Vote Crate Key · Streak Progress Placeholder',
    href: 'https://minecraft-mp.com/',
    isPlaceholder: true,
    statusLabel: 'Pending API integration',
  },
];

export const VOTE_REWARD_TIERS: VoteRewardTier[] = [
  {
    id: 'tier-daily',
    milestone: 'Each Verified Vote',
    title: 'Standard Vote Reward',
    description:
      'Planned drop of a Vote Crate Key and configurable survival bonus delivered once NuVotifier is linked.',
  },
  {
    id: 'tier-weekly',
    milestone: '7-Day Streak (Planned)',
    title: 'Weekly Patron Bonus',
    description:
      'Milestone rewards configured in your rewards plugin to recognize consistent community supporters.',
  },
  {
    id: 'tier-monthly',
    milestone: 'Top Monthly Voters',
    title: 'Leaderboard Recognition',
    description:
      'End-of-month cosmetic or crate key recognition once real vote tracking is active.',
  },
];

export const COMMUNITY_FEED: CommunityFeedItem[] = [
  {
    id: 'com-1',
    kind: 'announcement',
    title: 'Welcome to the Aurasianz Portal Preview',
    dateLabel: 'Launch Preparation',
    summary:
      'Our web hub is live in preview mode while server IP, Discord invites, rank pricing, and live status endpoints are being finalized.',
    authorLabel: 'Aurasianz Staff',
    isPlaceholder: true,
  },
  {
    id: 'com-2',
    kind: 'update',
    title: 'Configurable Economy & Land Claim Blueprints',
    dateLabel: 'Roadmap Item',
    summary:
      'Initial balancing passes for player-driven shops, NPC reference stalls, and starter claim quotas are underway ahead of opening day.',
    authorLabel: 'Development Team',
    isPlaceholder: true,
  },
  {
    id: 'com-3',
    kind: 'event',
    title: 'Opening Weekend Citadel Build Showcase',
    dateLabel: 'Scheduled Soon',
    summary:
      'Once launch dates are locked, builders will gather around the spawn amphitheater for a themed community kickoff event.',
    authorLabel: 'Event Hosts',
    isPlaceholder: true,
  },
  {
    id: 'com-4',
    kind: 'announcement',
    title: 'Draft Community Rules Published for Review',
    dateLabel: 'Policy Draft',
    summary:
      'Review our seven core rule categories before joining. Feedback channels will open inside the official Discord server.',
    authorLabel: 'Moderation Team',
    isPlaceholder: true,
  },
  {
    id: 'com-5',
    kind: 'update',
    title: 'Store & Voting Integration Readiness',
    dateLabel: 'Infrastructure',
    summary:
      'Both the Ranks Store and Vote portals are prepared to link securely with a verified payment gateway and NuVotifier webhook.',
    authorLabel: 'Operations',
    isPlaceholder: true,
  },
  {
    id: 'com-6',
    kind: 'event',
    title: 'First Seasonal Survival Tournament',
    dateLabel: 'Planned Event',
    summary:
      'Competitive bracket formats and transparent prize tables will be posted here once the server goes live.',
    authorLabel: 'Event Hosts',
    isPlaceholder: true,
  },
];
