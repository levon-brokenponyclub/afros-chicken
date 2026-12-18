import type { NextConfig } from 'next';
import { LEGACY_REDIRECTS } from './data/legacy-redirects';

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
    // Addresses from the previous WordPress site (data/legacy-redirects.ts), then catch-alls for anything else under these paths
    ...Object.entries(LEGACY_REDIRECTS).map(([source, destination]) => ({ source, destination, permanent: true })),
    { source: '/menu/:path+', destination: '/menu', permanent: true },
    { source: '/menu-items/:path+', destination: '/menu', permanent: true },
    { source: '/my-account/:path+', destination: '/menu', permanent: true },
  ],
};

export default nextConfig;
