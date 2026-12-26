import type { Metadata, Viewport } from 'next';
import './globals.css';
import { fontVars } from './fonts';
import { site } from './site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Tumakuru360 | Websites for Tumakuru businesses', template: '%s | Tumakuru360' },
  description: 'Explore Tumakuru’s landmarks, then open sample websites for restaurants, clinics, marriage halls, shops and more. Pick one and get it made for your business.',
  icons: { icon: '/favicon.svg' },
  openGraph: { type: 'website', siteName: 'Tumakuru360', locale: 'en_IN', images: [{ url: '/photos/og.jpg', width: 1200, height: 630, alt: 'Hills at Devarayanadurga, near Tumakuru' }] },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#11243b' };

// Runs before first paint so returning Kannada readers don't see a flash of English.
const restoreLanguage = `try{if(localStorage.getItem('lang')==='kn'){var r=document.documentElement;r.dataset.lang='kn';r.lang='kn'}}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-lang="en" className={fontVars} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: restoreLanguage }} />
        {children}
      </body>
    </html>
  );
}
