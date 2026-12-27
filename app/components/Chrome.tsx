import Link from 'next/link';
import { LangToggle } from './LangToggle';
import { T } from './T';
import { HostButton } from './HostForm';
import { site, whatsappHref } from '../site';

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
          <Link href="/directory/"><T en="All businesses" kn="ಎಲ್ಲಾ ವ್ಯಾಪಾರಗಳು" /></Link>
          <Link href="/#landmarks"><T en="Landmarks" kn="ತಾಣಗಳು" /></Link>
          <Link href="/#list"><T en="List yours" kn="ನಿಮ್ಮದನ್ನು ಸೇರಿಸಿ" /></Link>
        </nav>
        <LangToggle />
      </div>
    </header>
  );
}

/** Mentions WhatsApp once a number is set in site.ts. */
export function ReachUs() {
  return site.whatsapp
    ? <T en="Fill in a short form or WhatsApp us. We’ll do the rest." kn="ಚಿಕ್ಕ ಫಾರ್ಮ್ ಭರ್ತಿ ಮಾಡಿ ಅಥವಾ ವಾಟ್ಸ್‌ಆ್ಯಪ್ ಮಾಡಿ. ಉಳಿದದ್ದು ನಮ್ಮ ಕೆಲಸ." />
    : <T en="Fill in a short form. We’ll do the rest." kn="ಚಿಕ್ಕ ಫಾರ್ಮ್ ಭರ್ತಿ ಮಾಡಿ. ಉಳಿದದ್ದು ನಮ್ಮ ಕೆಲಸ." />;
}

/** Ways to reach the site owner about getting listed. Pass a category slug to choose it in the form. */
export function ContactOwner({ category = '' }: { category?: string }) {
  return (
    <div className="actions">
      <HostButton className="btn" category={category}><T en="Host your business" kn="ನಿಮ್ಮ ವ್ಯಾಪಾರ ಸೇರಿಸಿ" /></HostButton>
      {site.whatsapp && (
        <a className="btn ghost" target="_blank" rel="noopener" href={whatsappHref(site.whatsapp, `Hello ${site.name}, I want to list my business.`)}>
          <T en="WhatsApp" kn="ವಾಟ್ಸ್‌ಆ್ಯಪ್" />
        </a>
      )}
    </div>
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
          <Link href="/directory/"><T en="All businesses" kn="ಎಲ್ಲಾ ವ್ಯಾಪಾರಗಳು" /></Link>
          <Link href="/#landmarks"><T en="Landmarks" kn="ತಾಣಗಳು" /></Link>
          <Link href="/credits/"><T en="Photo credits" kn="ಚಿತ್ರ ಕೃಪೆ" /></Link>
          <HostButton><T en="Host your business" kn="ನಿಮ್ಮ ವ್ಯಾಪಾರ ಸೇರಿಸಿ" /></HostButton>
        </nav>
        <p className="fine">© 2026 {site.name}. Powered by <a href={site.companyUrl}>{site.company}</a>.</p>
      </div>
    </footer>
  );
}
