import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteMotion } from '@/components/SiteMotion';
import './globals.css';

export const metadata: Metadata = {
  title: { template: "%s | Afro's Chicken Shop", default: "Afro's Chicken Shop" },
  icons: { icon: { url: '/assets/logos/afros-enclosed-round.svg', type: 'image/svg+xml' } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Entrance animations only hide content when JavaScript runs; set before first paint so nothing flashes */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <SiteHeader />
        {children}
        <Footer />
        <SiteMotion />
        {/* Both are switched on in the Vercel project dashboard */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
