'use client';

import { createContext, useContext, useRef, useState } from 'react';
import { categories } from '../categories';
import { checkForm, emptyForm, OTHER, registerUrl, type Field, type Form } from '../register';
import { site } from '../site';

const en = {
  title: 'Host your business on Tumakuru360',
  businessName: 'Business name',
  category: 'Type of business',
  choose: 'Choose one',
  other: 'Others',
  otherCategory: 'What are you looking for?',
  ownerName: 'Your name',
  phone: 'Phone number',
  email: 'Email (optional)',
  about: 'About your business (optional)',
  send: 'Send my details',
  sending: 'Sending…',
  close: 'Close',
  privacy: 'We use these details only to contact you about your page.',
  thanks: (name: string) => `Thank you, ${name}.`,
  next: (f: Form) => `We have the details for ${f.businessName.trim()}. We’ll contact you at ${f.email.trim() ? `${f.phone.trim()} or ${f.email.trim()}` : f.phone.trim()} about photos, prices and timings.`,
  notSent: 'We could not send your details.',
  tooMany: 'Too many tries from this connection.',
  offline: 'We could not reach the server.',
  retry: 'Please try again later, or email us:',
  errors: {
    businessName: 'Enter your business name.',
    category: 'Choose the type of business.',
    otherCategory: 'Tell us what you are looking for.',
    ownerName: 'Enter your name, without numbers.',
    phone: 'Enter a 10-digit phone number.',
    email: 'Enter an email like name@example.com, or leave this empty.',
    about: 'Write a few words, or leave this empty.',
  } satisfies Record<Field, string>,
};

const kn: typeof en = {
  title: 'ನಿಮ್ಮ ವ್ಯಾಪಾರವನ್ನು ತುಮಕೂರು360 ಗೆ ಸೇರಿಸಿ',
  businessName: 'ವ್ಯಾಪಾರದ ಹೆಸರು',
  category: 'ವ್ಯಾಪಾರದ ವಿಧ',
  choose: 'ಒಂದನ್ನು ಆರಿಸಿ',
  other: 'ಇತರೆ',
  otherCategory: 'ನೀವು ಏನನ್ನು ಹುಡುಕುತ್ತಿದ್ದೀರಿ?',
  ownerName: 'ನಿಮ್ಮ ಹೆಸರು',
  phone: 'ಫೋನ್ ಸಂಖ್ಯೆ',
  email: 'ಇಮೇಲ್ (ಐಚ್ಛಿಕ)',
  about: 'ನಿಮ್ಮ ವ್ಯಾಪಾರದ ಬಗ್ಗೆ (ಐಚ್ಛಿಕ)',
  send: 'ವಿವರ ಕಳುಹಿಸಿ',
  sending: 'ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…',
  close: 'ಮುಚ್ಚಿ',
  privacy: 'ನಿಮ್ಮ ಪುಟದ ಬಗ್ಗೆ ಸಂಪರ್ಕಿಸಲು ಮಾತ್ರ ಈ ವಿವರಗಳನ್ನು ಬಳಸುತ್ತೇವೆ.',
  thanks: (name) => `ಧನ್ಯವಾದಗಳು, ${name}.`,
  next: (f) => `${f.businessName.trim()} ವಿವರಗಳು ನಮಗೆ ತಲುಪಿವೆ. ಫೋಟೋ, ಬೆಲೆ ಮತ್ತು ಸಮಯದ ಬಗ್ಗೆ ತಿಳಿಯಲು ${f.email.trim() ? `${f.phone.trim()} ಅಥವಾ ${f.email.trim()}` : f.phone.trim()} ಮೂಲಕ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.`,
  notSent: 'ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಕಳುಹಿಸಲು ಆಗಲಿಲ್ಲ.',
  tooMany: 'ಹಲವು ಬಾರಿ ಪ್ರಯತ್ನಿಸಲಾಗಿದೆ.',
  offline: 'ಸರ್ವರ್ ಸಂಪರ್ಕ ಸಿಗಲಿಲ್ಲ.',
  retry: 'ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ ಇಮೇಲ್ ಮಾಡಿ:',
  errors: {
    businessName: 'ವ್ಯಾಪಾರದ ಹೆಸರು ಬರೆಯಿರಿ.',
    category: 'ವ್ಯಾಪಾರದ ವಿಧ ಆರಿಸಿ.',
    otherCategory: 'ನೀವು ಏನನ್ನು ಹುಡುಕುತ್ತಿದ್ದೀರಿ ಎಂದು ಬರೆಯಿರಿ.',
    ownerName: 'ನಿಮ್ಮ ಹೆಸರು ಬರೆಯಿರಿ, ಅಂಕಿಗಳಿಲ್ಲದೆ.',
    phone: '10 ಅಂಕಿಯ ಫೋನ್ ಸಂಖ್ಯೆ ಬರೆಯಿರಿ.',
    email: 'ಸರಿಯಾದ ಇಮೇಲ್ ಬರೆಯಿರಿ, ಅಥವಾ ಖಾಲಿ ಬಿಡಿ. ಉದಾ: name@example.com',
    about: 'ಕೆಲವು ಪದಗಳಲ್ಲಿ ಬರೆಯಿರಿ, ಅಥವಾ ಖಾಲಿ ಬಿಡಿ.',
  },
};

const order: Field[] = ['businessName', 'category', 'otherCategory', 'ownerName', 'phone', 'email', 'about'];

const OpenForm = createContext<(category: string) => void>(() => {});

/** Opens the form from anywhere on the site. Pass a category slug to choose it in advance. */
export function HostButton({ className, category = '', children }: { className?: string; category?: string; children: React.ReactNode }) {
  const open = useContext(OpenForm);
  return <button type="button" className={className} onClick={() => open(category)} aria-haspopup="dialog">{children}</button>;
}

/** Holds the form in a dialog. Used once, in the layout. */
export function HostForm({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  // The language can't change while the dialog is open, so it is read on opening.
  const [lang, setLang] = useState<'en' | 'kn'>('en');
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<ReadonlySet<Field>>(new Set());
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [failure, setFailure] = useState<'' | 'notSent' | 'tooMany' | 'offline'>('');
  const t = lang === 'kn' ? kn : en;

  const open = (category: string) => {
    setLang(document.documentElement.dataset.lang === 'kn' ? 'kn' : 'en');
    const kept = state === 'done' ? emptyForm : form;
    setForm({ ...kept, category: category || kept.category });
    if (state === 'done') setState('idle');
    if (category) mark('category', false);
    dialog.current?.showModal();
  };

  const mark = (key: Field, wrong: boolean) => setErrors((old) => {
    const next = new Set(old);
    if (wrong) next.add(key); else next.delete(key);
    return next;
  });
  const set = (key: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [key]: e.target.value });
    if (key !== 'website') mark(key, false);
  };
  // Checks a field when the person leaves it. Empty fields wait until they press Send.
  const leave = (key: Field) => () => { if (form[key].trim()) mark(key, checkForm(form).has(key)); };

  const showErrors = (found: Set<Field>) => {
    setErrors(found);
    const first = order.find((key) => found.has(key));
    if (first) document.getElementById(`host-${first}`)?.focus();
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setFailure('');
    const found = checkForm(form);
    if (found.size > 0) return showErrors(found);
    setState('sending');
    try {
      const res = await fetch(registerUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (res.ok) return setState('done');
      const data = await res.json().catch(() => ({}));
      if (data.errors) showErrors(new Set(Object.keys(data.errors) as Field[]));
      else setFailure(res.status === 429 ? 'tooMany' : 'notSent');
    } catch {
      setFailure('offline');
    }
    setState('idle');
  }

  const attrs = (key: Field) => ({
    id: `host-${key}`,
    name: key,
    value: form[key],
    onChange: set(key),
    onBlur: leave(key),
    required: key !== 'about' && key !== 'email',
    'aria-invalid': errors.has(key),
    'aria-describedby': errors.has(key) ? `host-${key}-error` : undefined,
  });
  const field = (key: Field, control: React.ReactNode, wide = false) => (
    <div className={wide ? 'field wide' : 'field'}>
      <label htmlFor={`host-${key}`}>{t[key]}</label>
      {control}
      {errors.has(key) && <p id={`host-${key}-error`} className="error">{t.errors[key]}</p>}
    </div>
  );

  return (
    <OpenForm.Provider value={open}>
      {children}
      <dialog ref={dialog} className="host-dialog" lang={lang} aria-labelledby="host-title" onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <div className="host-sheet">
          <button type="button" className="host-close" onClick={() => dialog.current?.close()}>{t.close}</button>
          {state === 'done' ? (
            <div role="status">
              <h2 id="host-title">{t.thanks(form.ownerName.trim())}</h2>
              <p>{t.next(form)}</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h2 id="host-title">{t.title}</h2>
              {field('businessName', <input {...attrs('businessName')} autoComplete="organization" maxLength={80} />)}
              {field('category', (
                <select {...attrs('category')}>
                  <option value="">{t.choose}</option>
                  {categories.map((c) => <option key={c.slug} value={c.slug}>{lang === 'kn' ? c.kn : c.label}</option>)}
                  <option value={OTHER}>{t.other}</option>
                </select>
              ))}
              {form.category === OTHER && field('otherCategory', <input {...attrs('otherCategory')} maxLength={80} />, true)}
              {field('ownerName', <input {...attrs('ownerName')} autoComplete="name" maxLength={80} />)}
              {field('phone', <input {...attrs('phone')} type="tel" autoComplete="tel" maxLength={20} />)}
              {field('email', <input {...attrs('email')} type="email" autoComplete="email" maxLength={120} />)}
              {field('about', <textarea {...attrs('about')} rows={3} maxLength={1000} />, true)}
              <div className="trap" aria-hidden="true">
                <label htmlFor="host-website">Leave this empty</label>
                <input id="host-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
              </div>
              {/* preventDefault keeps focus in the field: an error appearing on blur would move this button away mid-click. */}
              <button type="submit" className="btn dark wide" onMouseDown={(e) => e.preventDefault()} disabled={state === 'sending'}>{state === 'sending' ? t.sending : t.send}</button>
              {failure && <p role="alert" className="error wide">{t[failure]} {t.retry} <a href={`mailto:${site.email}`}>{site.email}</a></p>}
              <p className="fine wide">{t.privacy}</p>
            </form>
          )}
        </div>
      </dialog>
    </OpenForm.Provider>
  );
}
