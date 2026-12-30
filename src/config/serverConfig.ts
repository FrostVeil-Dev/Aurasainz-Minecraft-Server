/**
 * Central configuration for AURASIANZ SMP.
 * Update placeholder addresses, links, and API endpoints here once finalized.
 */

export interface SocialLinkConfig {
  id: 'discord' | 'youtube' | 'tiktok' | 'x';
  label: string;
  href: string;
  isPlaceholder: boolean;
}

export interface ServerConfig {
  name: string;
  edition: string;
  serverIp: string;
  isIpPlaceholder: boolean;
  portLabel: string;
  discordInviteUrl: string;
  isDiscordPlaceholder: boolean;
  /**
   * Optional HTTPS endpoint for a future server-status backend proxy.
   * Keep null until a live Minecraft status API is connected.
   */
  statusApiEndpoint: string | null;
  /**
   * Optional payment provider storefront URL (e.g., Tebex / CraftingStore).
   * Keep null until checkout integration is configured.
   */
  storeProviderName: string;
  storeProviderUrl: string | null;
  supportEmailPlaceholder: string;
  socials: SocialLinkConfig[];
}

export const SERVER_CONFIG: ServerConfig = {
  name: 'AURASIANZ',
  edition: 'Java Edition SMP',
  serverIp: 'play.aurasianz.net',
  isIpPlaceholder: true,
  portLabel: '25565 (Default)',
  discordInviteUrl: 'https://discord.gg/aurasianz-placeholder',
  isDiscordPlaceholder: true,
  statusApiEndpoint: null,
  storeProviderName: 'Secure Store Provider (Pending Setup)',
  storeProviderUrl: null,
  supportEmailPlaceholder: 'support@aurasianz.example',
  socials: [
    {
      id: 'discord',
      label: 'Discord',
      href: 'https://discord.gg/aurasianz-placeholder',
      isPlaceholder: true,
    },
    {
      id: 'youtube',
      label: 'YouTube',
      href: 'https://youtube.com/@aurasianz-placeholder',
      isPlaceholder: true,
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      href: 'https://tiktok.com/@aurasianz-placeholder',
      isPlaceholder: true,
    },
    {
      id: 'x',
      label: 'X',
      href: 'https://x.com/aurasianz-placeholder',
      isPlaceholder: true,
    },
  ],
};

export const GENERATED_IMAGES = {
  hero: '/src/assets/images/hero_aurasianz_citadel_1798542115140.jpg',
  economyMarket: '/src/assets/images/realm_economy_market_1798542115775.jpg',
  enchantingSanctum: '/src/assets/images/realm_enchanting_sanctum_1798542116281.jpg',
  skyKingdom: '/src/assets/images/realm_sky_kingdom_1798542116281.jpg',
  communityHall: '/src/assets/images/community_discord_hall_1798542115869.jpg',
} as const;
