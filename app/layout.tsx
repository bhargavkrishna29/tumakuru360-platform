import type { Metadata, Viewport } from 'next';
import './globals.css';
import './looks.css';
import { fontVars } from './fonts';
import { HostForm } from './components/HostForm';
import { site } from './site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Tumakuru360 | Your city. Everything connected.', template: '%s | Tumakuru360' },
  description: 'Find restaurants, marriage halls, builders, car rentals, clinics and more in Tumakuru, and explore the landmarks around the city.',
  icons: { icon: '/favicon.svg' },
  openGraph: { type: 'website', siteName: 'Tumakuru360', locale: 'en_IN', images: [{ url: '/photos/og.jpg', width: 1200, height: 630, alt: 'Hills at Devarayanadurga, near Tumakuru' }] },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#11243b' };

// Runs before first paint so returning Kannada readers don't see a flash of English.
const restoreLanguage = `try{if(localStorage.getItem('lang')==='kn'){var r=document.documentElement;r.dataset.lang='kn';r.lang='kn'}}catch(e){}`;

// REVIEW ONLY: two designs in one build. ?look=city or ?look=night picks one, and the choice is remembered.
const pickLook = `(function(){var d=document.documentElement,k='city';try{k=new URLSearchParams(location.search).get('look')||localStorage.getItem('look')||k;if(k!=='night')k='city';localStorage.setItem('look',k)}catch(e){}d.dataset.look=k})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-lang="en" className={fontVars} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: restoreLanguage + pickLook }} />
        <HostForm>{children}</HostForm>
      </body>
    </html>
  );
}
