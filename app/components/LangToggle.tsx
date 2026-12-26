'use client';

export function LangToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.lang === 'kn' ? 'en' : 'kn';
    root.dataset.lang = next;
    root.lang = next;
    try { localStorage.setItem('lang', next); } catch { /* private mode */ }
  }
  return (
    <button type="button" className="lang" onClick={toggle}>
      <span className="en" lang="kn" aria-label="Switch to Kannada">ಕನ್ನಡ</span>
      <span className="kn" lang="en" aria-label="Switch to English">English</span>
    </button>
  );
}
