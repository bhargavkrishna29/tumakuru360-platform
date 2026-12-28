import Link from './Link';
import { LangToggle } from './LangToggle';
import { ModeToggle } from './ModeToggle';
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
          <Link href="/#list"><T en="For businesses" kn="ವ್ಯಾಪಾರಿಗಳಿಗೆ" /></Link>
        </nav>
        <ModeToggle />
        <LangToggle />
        <HostButton className="btn pro cta"><T en="List your business" kn="ವ್ಯಾಪಾರ ಸೇರಿಸಿ" /></HostButton>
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
      <HostButton className="btn" category={category}><T en="Start free" kn="ಉಚಿತವಾಗಿ ಶುರು ಮಾಡಿ" /></HostButton>
      {site.whatsapp && (
        <a className="btn ghost" target="_blank" rel="noopener" href={whatsappHref(site.whatsapp, `Hello ${site.name}, I want a website for my business.`)}>
          <T en="WhatsApp" kn="ವಾಟ್ಸ್‌ಆ್ಯಪ್" />
        </a>
      )}
    </div>
  );
}

/** Marks text the owner hasn't confirmed yet. Set `draft` to false in site.ts to remove every one. */
export function Draft() {
  return site.draft && <small className="draft"><T en="Draft" kn="ಕರಡು" /></small>;
}

const whatsappIcon = <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.6 21.4l4.7-1.2A9.5 9.5 0 1 0 12 2.5Z" /><path fill="currentColor" transform="translate(6.1 6.1) scale(.5)" d="M6.62 10.79a15.1 15.1 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" /></svg>;

/** Floats on every page except the business pages, where a customer would message us instead of the shop. */
function WhatsAppButton() {
  if (site.whatsapp) {
    return (
      <a className="wa wa-btn" target="_blank" rel="noopener" href={whatsappHref(site.whatsapp, `Hello ${site.name}, I want a website for my business.`)}>
        {whatsappIcon}<span><T en="WhatsApp us" kn="ವಾಟ್ಸ್‌ಆ್ಯಪ್ ಮಾಡಿ" /></span>
      </a>
    );
  }
  return site.draft && (
    <details className="wa">
      <summary className="wa-btn">{whatsappIcon}<span><T en="WhatsApp us" kn="ವಾಟ್ಸ್‌ಆ್ಯಪ್ ಮಾಡಿ" /></span></summary>
      <p><Draft /> <T en="This will open a WhatsApp chat once the number is added." kn="ಸಂಖ್ಯೆ ಸೇರಿಸಿದ ಮೇಲೆ ಇಲ್ಲಿ ವಾಟ್ಸ್‌ಆ್ಯಪ್ ತೆರೆಯುತ್ತದೆ." /></p>
    </details>
  );
}

export function Footer() {
  return (
    <>
    <WhatsAppButton />
    <footer className="foot">
      <div className="wrap">
        <div>
          <Logo />
          <p lang="kn">ನಮ್ಮ ಊರು. ನಮ್ಮ ಹೆಮ್ಮೆ.</p>
        </div>
        <nav aria-label="Footer">
          <Link href="/directory/"><T en="All businesses" kn="ಎಲ್ಲಾ ವ್ಯಾಪಾರಗಳು" /></Link>
          <Link href="/#landmarks"><T en="Landmarks" kn="ತಾಣಗಳು" /></Link>
          <Link href="/#about"><T en="About us" kn="ನಮ್ಮ ಬಗ್ಗೆ" /></Link>
          <Link href="/credits/"><T en="Photo credits" kn="ಚಿತ್ರ ಕೃಪೆ" /></Link>
          <HostButton><T en="Host your business" kn="ನಿಮ್ಮ ವ್ಯಾಪಾರ ಸೇರಿಸಿ" /></HostButton>
        </nav>
        <p className="fine">© 2026 {site.name}. Powered by <a href={site.companyUrl}>{site.company}</a>.</p>
      </div>
    </footer>
    </>
  );
}
