'use client';
import { T } from './T';

const other: Record<string, string> = { day: 'dusk', dusk: 'day', city: 'night', night: 'city' };

/** Light mode is the city by day, dark mode is the same city at dusk. The choice is remembered. */
export function ModeToggle() {
  const change = () => {
    const root = document.documentElement;
    const look = other[root.dataset.look ?? 'day'];
    root.dataset.look = look;
    try { localStorage.setItem('mode', look === 'dusk' || look === 'night' ? 'dark' : 'light'); } catch {}
    dispatchEvent(new Event('modechange'));
  };
  return (
    <button type="button" className="mode" onClick={change}>
      <span className="to-dark"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a.6.6 0 0 0-.8-.7 9.8 9.8 0 1 0 12.6 12.6.6.6 0 0 0-.7-.8Z" /></svg><i><T en="Dark mode" kn="ಡಾರ್ಕ್ ಮೋಡ್" /></i></span>
      <span className="to-light"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.6" fill="currentColor" /><path stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7" /></svg><i><T en="Light mode" kn="ಲೈಟ್ ಮೋಡ್" /></i></span>
    </button>
  );
}
