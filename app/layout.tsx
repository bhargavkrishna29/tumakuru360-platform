import type { Metadata, Viewport } from 'next';
import './globals.css';
import './looks.css';
import { fontVars } from './fonts';
import { HostForm } from './components/HostForm';
import { site } from './site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Tumakuru360 | Your city. Everything connected.', template: '%s | Tumakuru360' },
  description: 'Find restaurants, marriage halls, builders, car rentals and more in Tumakuru. Own a business? We build your website and list it here.',
  icons: { icon: '/favicon.svg' },
  openGraph: { type: 'website', siteName: 'Tumakuru360', locale: 'en_IN', images: [{ url: '/photos/og.jpg', width: 1200, height: 630, alt: 'Hills at Devarayanadurga, near Tumakuru' }] },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: [{ media: '(prefers-color-scheme: light)', color: '#8fd0ff' }, { media: '(prefers-color-scheme: dark)', color: '#0b0a12' }] };

// Runs before first paint so returning Kannada readers don't see a flash of English.
const restoreLanguage = `try{if(localStorage.getItem('lang')==='kn'){var r=document.documentElement;r.dataset.lang='kn';r.lang='kn'}}catch(e){}`;

// Light mode (city) or dark mode (night): the visitor's choice, otherwise the phone or computer's own setting.
// Then loads the matching home page picture early. ?look=city or ?look=night also picks one.
const pickLook = `(function(){var d=document.documentElement,k;try{k=new URLSearchParams(location.search).get('look');if(k)localStorage.setItem('mode',k);k=k||localStorage.getItem('mode')}catch(e){}if(k!=='night'&&k!=='city')k=matchMedia('(prefers-color-scheme: dark)').matches?'night':'city';d.dataset.look=k;if(location.pathname==='/'){var l=document.createElement('link');l.rel='preload';l.as='image';l.fetchPriority='high';l.href='/video/'+k+(matchMedia('(max-width: 800px), (max-aspect-ratio: 4/5)').matches?'-tall':'')+'.webp';document.head.append(l)}})()`;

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
