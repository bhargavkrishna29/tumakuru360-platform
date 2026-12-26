'use client';
import { useState } from 'react';
import { enquiryHref } from '../site';
import { T } from './T';

/** Builds a WhatsApp message from the form. Nothing is stored or sent to a server. */
export function EnquiryForm({ options }: { options: string[] }) {
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [design, setDesign] = useState('');

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = [
      'Hello Tumakuru360, I want a website.',
      `Name: ${name.trim()}`,
      `Business: ${business.trim()}`,
      `Design: ${design || 'Not sure yet'}`,
    ].join('\n');
    window.open(enquiryHref(text), '_blank', 'noopener');
  }

  return (
    <form className="form" onSubmit={submit}>
      <label htmlFor="f-name"><T en="Your name" kn="ನಿಮ್ಮ ಹೆಸರು" /></label>
      <input id="f-name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      <label htmlFor="f-business"><T en="Business name" kn="ವ್ಯಾಪಾರದ ಹೆಸರು" /></label>
      <input id="f-business" required autoComplete="organization" value={business} onChange={(e) => setBusiness(e.target.value)} />
      <label htmlFor="f-design"><T en="Design you like" kn="ಇಷ್ಟವಾದ ವಿನ್ಯಾಸ" /></label>
      <select id="f-design" value={design} onChange={(e) => setDesign(e.target.value)}>
        <option value="">Not sure yet</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      <button type="submit" className="btn"><T en="Send on WhatsApp" kn="ವಾಟ್ಸ್‌ಆ್ಯಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ" /></button>
      <p className="hint"><T en="Opens WhatsApp with your message ready. We don’t store anything here." kn="ನಿಮ್ಮ ಸಂದೇಶದೊಂದಿಗೆ ವಾಟ್ಸ್‌ಆ್ಯಪ್ ತೆರೆಯುತ್ತದೆ." /></p>
    </form>
  );
}
