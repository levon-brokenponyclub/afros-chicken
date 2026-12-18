import type { NextConfig } from 'next';

const PAGES = [
  'menu',
  'shops',
  'functions',
  'franchising',
  'about',
  'b2b',
  'careers',
  'contact',
  'terms',
  'privacy',
  'paia',
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  agentRules: false, // CLAUDE.md holds this repo's instructions
  experimental: { agentUpgrade: false },
  // Addresses from the first version of the site (menu.html etc.) keep working
  redirects: async () => [
    { source: '/index.html', destination: '/', permanent: true },
    { source: `/:page(${PAGES.join('|')}).html`, destination: '/:page', permanent: true },
  ],
};

export default nextConfig;
