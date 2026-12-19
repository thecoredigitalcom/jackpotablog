// Site-wide settings. Edit here rather than in templates.
export const SITE = {
  // Canonical host for every URL (canonicals, og, schema, sitemaps, RSS).
  // jackpota.blog serves the same pages; blogs.jackpota.com is the indexed address.
  url: 'https://blogs.jackpota.com',
  name: 'Jackpota Blog',
  title: 'The Official Blog of Jackpota.com',
  description:
    'Slot mechanics, jackpot explainers and game guides from Jackpota, the free-to-play social casino.',
  locale: 'en_US',
  logo: '/wp-content/uploads/2025/10/logo.png',
  ogImage: '/wp-content/uploads/2026/01/Jackpota_Banner_Ad.jpg',
  postsPerPage: 9,
  // Indexed by search engines. Set INDEXING=false in the build env to noindex a build.
  indexing: import.meta.env.INDEXING !== 'false',
  promo: {
    href: 'https://www.jackpota.com/register',
    image: '/wp-content/uploads/2026/01/Jackpota_Banner_Ad.jpg',
    alt: 'Jackpota — Get 7,500 free Gold Coins. Open a free account now.',
    // Banner shown after the first row of the homepage grid.
    banner: '/wp-content/uploads/2026/12/home-banner-7500-gold-coins.jpg',
    bannerAlt: '7,500 free Gold Coins. Open a free account now and claim yours. Join Now!',
  },
};

export const NAV = [
  { label: 'All Games', href: 'https://www.jackpota.com/games/slots' },
  { label: 'About Us', href: 'https://www.jackpota.com/about' },
  { label: 'Promos', href: 'https://www.jackpota.com/promotions' },
  { label: 'Help', href: 'https://support.jackpota.com/hc/en-us/requests/new' },
];

export const FOOTER = {
  about: [
    { label: 'About Jackpota.com', href: 'https://www.jackpota.com/about' },
    { label: 'Official Blog', href: '/' },
    { label: 'Terms of Service', href: 'https://www.jackpota.com/terms-of-service' },
    { label: 'Player Safety', href: 'https://www.jackpota.com/player-safety' },
    { label: 'Privacy Policy', href: 'https://www.jackpota.com/privacy' },
    { label: 'Partner With Us', href: 'https://tracker.silversocialgames.com/v2/sign-up?' },
  ],
  games: [
    { label: 'Popular', href: 'https://www.jackpota.com/games/slots/popular' },
    { label: 'Hold and Win', href: 'https://www.jackpota.com/games/slots/hold-and-win' },
    { label: 'Classic', href: 'https://www.jackpota.com/games/slots/classic-games' },
    { label: 'Megaways', href: 'https://www.jackpota.com/games/slots/megaways' },
    { label: 'All New', href: 'https://www.jackpota.com/games/slots/newest' },
    { label: 'Slots', href: 'https://www.jackpota.com/games/slots' },
  ],
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/jackpotadotcom' },
    { label: 'Instagram', href: 'https://www.instagram.com/jackpotacom/' },
    { label: 'X', href: 'https://twitter.com/jackpotacom' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@jackpotacom' },
    { label: 'Discord', href: 'https://discord.gg/4MFxGgp3Fc' },
    { label: 'YouTube', href: 'https://www.youtube.com/@Jackpotacom' },
  ],
};
