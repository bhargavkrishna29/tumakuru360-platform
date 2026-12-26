import Link from 'next/link';
import { LangToggle } from './LangToggle';
import { T } from './T';
import { enquiryHref, hasWhatsApp, site } from '../site';

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Tumakuru360 home">
      <svg viewBox="0 0 96 96" aria-hidden="true">
        <circle cx="48" cy="48" r="39" fill="none" stroke="#38d4b7" strokeWidth="6" strokeDasharray="210 35" transform="rotate(-55 48 48)" />
        <path fill="#fff" d="M48 22c-15 0-24 11-24 24 0 16 24 34 24 34s24-18 24-34c0-13-9-24-24-24Z" />
        <circle cx="48" cy="45" r="9" fill="#11243b" />
      </svg>
      <span>Tumakuru<b>360</b></span>
    </Link>
  );
}

export function Header({ overlay = false }: { overlay?: boolean }) {
  return (
    <header className={overlay ? 'top overlay' : 'top'}>
      <div className="wrap">
        <Logo />
        <nav aria-label="Main">
          <Link href="/#landmarks"><T en="Landmarks" kn="ತಾಣಗಳು" /></Link>
          <Link href="/directory/"><T en="Website designs" kn="ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸಗಳು" /></Link>
          <Link href="/#enquire"><T en="Get a website" kn="ವೆಬ್‌ಸೈಟ್ ಪಡೆಯಿರಿ" /></Link>
        </nav>
        <LangToggle />
      </div>
    </header>
  );
}

export function EnquireButton({ message, className = 'btn', children }: { message: string; className?: string; children?: React.ReactNode }) {
  return (
    <a className={className} href={enquiryHref(message)} target="_blank" rel="noopener">
      {children ?? (hasWhatsApp
        ? <T en="Ask on WhatsApp" kn="ವಾಟ್ಸ್‌ಆ್ಯಪ್‌ನಲ್ಲಿ ಕೇಳಿ" />
        : <T en={`Contact ${site.company}`} kn="ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ" />)}
    </a>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div>
          <Logo />
          <p lang="kn">ನಮ್ಮ ಊರು. ನಮ್ಮ ಹೆಮ್ಮೆ.</p>
        </div>
        <nav aria-label="Footer">
          <Link href="/#landmarks"><T en="Landmarks" kn="ತಾಣಗಳು" /></Link>
          <Link href="/directory/"><T en="Website designs" kn="ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸಗಳು" /></Link>
          <Link href="/credits/"><T en="Photo credits" kn="ಚಿತ್ರ ಕೃಪೆ" /></Link>
          <a href={site.companyUrl}>{site.company}</a>
        </nav>
        <p className="fine">© 2026 {site.name}. Powered by {site.company}.</p>
      </div>
    </footer>
  );
}
