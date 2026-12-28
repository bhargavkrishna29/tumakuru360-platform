import type { Metadata, Viewport } from 'next';
import './globals.css';
import './looks.css';
import './pro.css';
import { fontVars } from './fonts';
import { HostForm } from './components/HostForm';
import { site } from './site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Tumakuru360 | Your city. Everything connected.', template: '%s | Tumakuru360' },
  description: 'Find restaurants, marriage halls, builders, car rentals and more in Tumakuru. Own a business? We build your page, free to start.',
  icons: { icon: '/favicon.svg' },
  openGraph: { type: 'website', siteName: 'Tumakuru360', locale: 'en_IN', images: [{ url: '/photos/og.jpg', width: 1200, height: 630, alt: 'Hills at Devarayanadurga, near Tumakuru' }] },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: [{ media: '(prefers-color-scheme: light)', color: '#0a2a33' }, { media: '(prefers-color-scheme: dark)', color: '#071a20' }] };

// Runs before first paint so returning Kannada readers don't see a flash of English.
const restoreLanguage = `try{if(localStorage.getItem('lang')==='kn'){var r=document.documentElement;r.dataset.lang='kn';r.lang='kn'}}catch(e){}`;

// Light mode (day) or dark mode (dusk): the visitor's choice, otherwise the phone or computer's own setting.
// Then loads the matching home page picture early. ?look=day, dusk, city or night picks one. The two earlier designs,
// city and night, last until the tab is closed, so the plain address always shows the current design.
const pickLook = `(function(){var d=document.documentElement,q,m,old;try{q=new URLSearchParams(location.search).get('look');if(!/^(day|dusk|city|night)$/.test(q))q=null;if(q){sessionStorage.setItem('old',/city|night/.test(q)?'1':'');localStorage.setItem('mode',/dusk|night/.test(q)?'dark':'light')}old=sessionStorage.getItem('old');m=localStorage.getItem('mode')}catch(e){}var dark=/^(dark|night)$/.test(m)||!m&&matchMedia('(prefers-color-scheme: dark)').matches,k=q||(old?(dark?'night':'city'):(dark?'dusk':'day'));d.dataset.look=k;if(location.pathname==='/'){var l=document.createElement('link');l.rel='preload';l.as='image';l.fetchPriority='high';l.href='/video/'+k+(matchMedia('(max-width: 800px), (max-aspect-ratio: 4/5)').matches?'-tall':'')+'.webp';document.head.append(l)}})()`;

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
