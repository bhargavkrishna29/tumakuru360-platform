'use client';

import { useEffect, useRef, useState } from 'react';
import { HostButton } from './HostForm';
import Link from './Link';
import { Robot, type Act } from './Robot';
import { T } from './T';

type PageLink = { id: string; href: string; en: string; kn: string };
type Status = 'answer' | 'missing' | 'outside' | 'busy' | 'too-fast' | 'off';
type Exchange = { question: string; status?: Status; text?: string; links?: PageLink[] };

const listing: PageLink = { id: 'form', href: '', en: 'List your business', kn: 'ವ್ಯಾಪಾರ ಸೇರಿಸಿ' };
const directory: PageLink = { id: 'directory', href: '/directory/', en: 'Search all businesses', kn: 'ವ್ಯಾಪಾರಗಳನ್ನು ಹುಡುಕಿ' };
const landmarks: PageLink = { id: 'landmarks', href: '/#landmarks', en: 'All landmarks', kn: 'ಎಲ್ಲಾ ತಾಣಗಳು' };

/** Fixed replies. The AI never writes these. */
const fixed: Record<Exclude<Status, 'answer'>, { en: string; kn: string; links: PageLink[] }> = {
  outside: { en: 'I can only help with Tumakuru360: the landmarks and businesses here, and listing your own.', kn: 'ನಾನು ತುಮಕೂರು360 ಬಗ್ಗೆ ಮಾತ್ರ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ: ಇಲ್ಲಿನ ತಾಣಗಳು, ವ್ಯಾಪಾರಗಳು ಮತ್ತು ನಿಮ್ಮ ವ್ಯಾಪಾರ ಸೇರಿಸುವುದು.', links: [landmarks, listing] },
  missing: { en: 'Tumakuru360 doesn’t have that yet.', kn: 'ಆ ಮಾಹಿತಿ ತುಮಕೂರು360 ನಲ್ಲಿ ಇನ್ನೂ ಇಲ್ಲ.', links: [landmarks, directory] },
  busy: { en: 'I can’t answer right now. Please try again later, or look here:', kn: 'ಈಗ ಉತ್ತರಿಸಲು ಆಗುತ್ತಿಲ್ಲ. ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ ಇಲ್ಲಿ ನೋಡಿ:', links: [landmarks, directory, listing] },
  'too-fast': { en: 'That was a lot of questions. Please wait a minute and ask again.', kn: 'ತುಂಬಾ ಪ್ರಶ್ನೆಗಳು ಬಂದಿವೆ. ಒಂದು ನಿಮಿಷ ಬಿಟ್ಟು ಮತ್ತೆ ಕೇಳಿ.', links: [] },
  off: { en: 'The assistant isn’t switched on yet. You can look here:', kn: 'ಸಹಾಯಕ ಇನ್ನೂ ಶುರುವಾಗಿಲ್ಲ. ಇಲ್ಲಿ ನೋಡಿ:', links: [landmarks, directory, listing] },
};

const starters = [
  { en: 'Which landmarks are close to the city?', kn: 'ನಗರದ ಹತ್ತಿರ ಯಾವ ತಾಣಗಳಿವೆ?' },
  { en: 'Where can I trek?', kn: 'ಚಾರಣಕ್ಕೆ ಎಲ್ಲಿಗೆ ಹೋಗಬಹುದು?' },
  { en: 'What does a website cost?', kn: 'ವೆಬ್‌ಸೈಟ್‌ಗೆ ಎಷ್ಟು ಖರ್ಚಾಗುತ್ತದೆ?' },
  { en: 'How do I list my shop?', kn: 'ನನ್ನ ಅಂಗಡಿಯನ್ನು ಹೇಗೆ ಸೇರಿಸುವುದು?' },
];

/** What the robot does each time someone taps it, in turn. */
const tricks: Act[] = ['spin', 'jump', 'dance', 'wave'];

/** A chat that answers from this site only. worker/ask.ts does the answering. */
export function Assistant() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const [chat, setChat] = useState<Exchange[]>([]);
  const [text, setText] = useState('');
  const [act, setAct] = useState<{ name: Act; n: number }>({ name: '', n: 0 });
  const waiting = chat.length > 0 && !chat[chat.length - 1].status;

  // Every page loads fresh, so the chat is kept for this tab. Without it, following a link would lose the answer.
  useEffect(() => {
    try { setChat(JSON.parse(sessionStorage.getItem('assistant') ?? '[]')); } catch {}
  }, []);
  useEffect(() => {
    if (chat.length > 0 && !waiting) try { sessionStorage.setItem('assistant', JSON.stringify(chat.slice(-12))); } catch {}
    log.current?.lastElementChild?.scrollIntoView({ block: 'nearest' });
  }, [chat, waiting]);

  // Each act plays once, then the robot stands still again.
  const perform = (name: Act) => setAct((old) => ({ name, n: old.n + 1 }));
  useEffect(() => {
    if (!act.name) return;
    const timer = setTimeout(() => setAct((old) => ({ ...old, name: '' })), 1900);
    return () => clearTimeout(timer);
  }, [act]);
  const taps = useRef(0);

  const open = () => {
    dialog.current?.showModal();
    perform('wave');
    // On a phone this would open the keyboard over the suggestions.
    if (matchMedia('(hover: hover)').matches) input.current?.focus();
    log.current?.lastElementChild?.scrollIntoView({ block: 'nearest' });
  };

  async function send(question: string) {
    question = question.trim();
    if (!question || waiting) return;
    setText('');
    setChat((old) => [...old, { question }]);
    const before = chat.filter((x) => x.status === 'answer').slice(-3);
    const turns = [...before.flatMap((x) => [{ from: 'visitor', text: x.question }, { from: 'bot', text: x.text }]), { from: 'visitor', text: question }];
    let result: Omit<Exchange, 'question'> = { status: 'busy' };
    try {
      const res = await fetch('/api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ turns }) });
      const data = await res.json();
      if (res.ok) result = data;
      else if (data.error === 'too-fast' || data.error === 'off') result = { status: data.error };
    } catch {}
    setChat((old) => [...old.slice(0, -1), { question, ...result }]);
    perform(result.status === 'answer' ? 'nod' : 'shake');
  }

  const showLinks = (links: PageLink[]) => links.length > 0 && (
    <div className="bot-links">
      {links.map((l) => l.id === 'form'
        ? <HostButton key={l.id}><T en={l.en} kn={l.kn} /></HostButton>
        : <Link key={l.id} href={l.href} onClick={() => dialog.current?.close()}><T en={l.en} kn={l.kn} /></Link>)}
    </div>
  );

  return (
    <>
      <button type="button" className="bot-open" onClick={open} aria-haspopup="dialog"><Robot /><span className="bot-label"><T en="Ask Tumakuru360" kn="ತುಮಕೂರು360 ಕೇಳಿ" /></span></button>
      <dialog ref={dialog} className="bot" aria-labelledby="bot-title" onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <div className="bot-head">
          <button type="button" className="bot-play" onClick={() => perform(tricks[taps.current++ % tricks.length])}>
            <Robot key={act.n} act={waiting ? 'think' : act.name} />
            <span className="bot-hidden"><T en="Play with the robot" kn="ರೋಬೋಟ್ ಜೊತೆ ಆಡಿ" /></span>
          </button>
          <div>
            <h2 id="bot-title"><T en="Ask Tumakuru360" kn="ತುಮಕೂರು360 ಕೇಳಿ" /></h2>
            <p aria-hidden="true"><T en="Tap me, I do tricks!" kn="ನನ್ನನ್ನು ಮುಟ್ಟಿ, ಆಟ ನೋಡಿ!" /></p>
          </div>
          <button type="button" className="bot-close" onClick={() => dialog.current?.close()}><T en="Close" kn="ಮುಚ್ಚಿ" /></button>
        </div>
        <div className="bot-log" ref={log} role="log" tabIndex={0} aria-labelledby="bot-title">
          <p><T en="Ask about Tumakuru’s landmarks, the businesses here, or getting your own business online." kn="ತುಮಕೂರಿನ ತಾಣಗಳು, ಇಲ್ಲಿನ ವ್ಯಾಪಾರಗಳು ಅಥವಾ ನಿಮ್ಮ ವ್ಯಾಪಾರವನ್ನು ಆನ್‌ಲೈನ್‌ಗೆ ತರುವ ಬಗ್ಗೆ ಕೇಳಿ." /></p>
          {chat.length === 0 && (
            <div className="bot-links">
              {starters.map((s) => <button type="button" key={s.en} onClick={() => send(document.documentElement.dataset.lang === 'kn' ? s.kn : s.en)}><T en={s.en} kn={s.kn} /></button>)}
            </div>
          )}
          {chat.flatMap((x, i) => [
            <p className="mine" key={`q${i}`}>{x.question}</p>,
            !x.status && <p className="bot-wait" key={`w${i}`}><T en="Looking" kn="ಹುಡುಕುತ್ತಿದ್ದೇನೆ" /><i /><i /><i /></p>,
            x.status === 'answer' && <p key={`a${i}`}>{x.text}</p>,
            x.status && x.status !== 'answer' && <p key={`a${i}`}><T en={fixed[x.status].en} kn={fixed[x.status].kn} /></p>,
            x.status && <div key={`l${i}`}>{showLinks(x.status === 'answer' ? x.links ?? [] : fixed[x.status].links)}</div>,
          ])}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); send(text); }}>
          <label className="bot-hidden" htmlFor="bot-text"><T en="Your question" kn="ನಿಮ್ಮ ಪ್ರಶ್ನೆ" /></label>
          <input ref={input} id="bot-text" value={text} onChange={(e) => setText(e.target.value)} maxLength={300} autoComplete="off" enterKeyHint="send" />
          <button type="submit" className="btn" disabled={waiting}><T en="Ask" kn="ಕೇಳಿ" /></button>
        </form>
        <p className="fine"><T en="Sometimes I may give wrong answers. Please don’t share personal details." kn="ಕೆಲವೊಮ್ಮೆ ನನ್ನ ಉತ್ತರ ತಪ್ಪಾಗಿರಬಹುದು. ದಯವಿಟ್ಟು ವೈಯಕ್ತಿಕ ವಿವರಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ." /></p>
      </dialog>
    </>
  );
}
