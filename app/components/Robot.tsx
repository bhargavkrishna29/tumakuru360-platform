'use client';

import { useEffect, useId, useRef, useState } from 'react';

/** What the robot is doing right now. '' is standing still, blinking. The movements are in looks.css. */
export type Act = '' | 'wave' | 'spin' | 'jump' | 'dance' | 'think' | 'nod' | 'shake';

const tricks: Act[] = ['spin', 'jump', 'dance', 'wave'];

/** Lets a robot act. perform() plays one act, then it stands still again. trick() plays the next trick each time. */
export function useActs() {
  const [act, setAct] = useState<{ name: Act; n: number }>({ name: '', n: 0 });
  const taps = useRef(0);
  useEffect(() => {
    if (!act.name) return;
    const timer = setTimeout(() => setAct((old) => ({ ...old, name: '' })), 1900);
    return () => clearTimeout(timer);
  }, [act]);
  const perform = (name: Act) => setAct((old) => ({ name, n: old.n + 1 }));
  return { act, perform, trick: () => perform(tricks[taps.current++ % tricks.length]) };
}

/** The assistant's robot. Its eyes follow the pointer or a finger. Give it a new key to repeat the same act. */
export function Robot({ act = '' }: { act?: Act }) {
  const id = useId();
  const box = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const look = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = box.current;
        if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height * 0.4);
        const far = Math.max(Math.hypot(x, y), 60);
        el.style.setProperty('--look-x', `${(x / far) * 5}px`);
        el.style.setProperty('--look-y', `${(y / far) * 4}px`);
      });
    };
    addEventListener('pointermove', look, { passive: true });
    addEventListener('pointerdown', look, { passive: true });
    return () => { cancelAnimationFrame(frame); removeEventListener('pointermove', look); removeEventListener('pointerdown', look); };
  }, []);

  const shell = `url(#${id}shell)`, glass = `url(#${id}glass)`, coral = `url(#${id}coral)`;
  return (
    <span className="robot" ref={box} data-act={act} aria-hidden="true">
      <svg viewBox="0 0 120 134">
        <defs>
          <linearGradient id={`${id}shell`} x1="0" y1="0" x2=".25" y2="1"><stop stopColor="#fff" /><stop offset=".55" stopColor="#eaf3f4" /><stop offset="1" stopColor="#afc9cf" /></linearGradient>
          <linearGradient id={`${id}glass`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#14505d" /><stop offset="1" stopColor="#051a20" /></linearGradient>
          <linearGradient id={`${id}coral`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ffab8a" /><stop offset="1" stopColor="#e2572c" /></linearGradient>
        </defs>
        <g className="robot-body">
          <path d="M50 78h20v10H50Z" fill="#7d9ba2" />
          <path d="M48 84h24c10 0 17 7 17 17v11c0 11-9 19-20 19H51c-11 0-20-8-20-19v-11c0-10 7-17 17-17Z" fill={shell} />
          <circle cx="60" cy="107" r="14.5" fill={glass} />
          <path d="M60 97.5c-4.8 0-7.7 3.5-7.7 7.7 0 5.2 7.7 11 7.7 11s7.7-5.8 7.7-11c0-4.2-2.9-7.7-7.7-7.7Z" fill={coral} /><circle cx="60" cy="105" r="2.9" fill="#fff" />
        </g>
        <g className="robot-head">
          <path d="M60 24V12" stroke="#9fbac1" strokeWidth="4" strokeLinecap="round" />
          <circle className="robot-glow" cx="60" cy="9" r="9" fill="#ff8f66" opacity=".35" /><circle cx="60" cy="9" r="5.5" fill={coral} />
          <rect x="7" y="42" width="14" height="24" rx="7" fill={coral} /><rect x="99" y="42" width="14" height="24" rx="7" fill={coral} />
          <rect x="14" y="21" width="92" height="64" rx="29" fill={shell} />
          <rect x="24" y="31" width="72" height="44" rx="20" fill={glass} />
          <path d="M34 39c5-4 12-5 21-5" stroke="#fff" strokeOpacity=".3" strokeWidth="3" strokeLinecap="round" fill="none" />
          <g className="robot-look">
            <g className="robot-eyes" fill="#7df3dc"><rect x="39" y="43" width="11" height="17" rx="5.5" /><rect x="70" y="43" width="11" height="17" rx="5.5" /></g>
            <g className="robot-smiling" fill="none" stroke="#7df3dc" strokeWidth="5" strokeLinecap="round"><path d="M37.5 55c2-8 12-8 14 0" /><path d="M68.5 55c2-8 12-8 14 0" /></g>
            <path d="M54 63c3 4 9 4 12 0" fill="none" stroke="#7df3dc" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
        <g className="robot-arm left"><rect x="21" y="88" width="13" height="31" rx="6.5" fill={shell} /><circle cx="27.5" cy="117" r="7" fill={coral} /></g>
        <g className="robot-arm right"><rect x="86" y="88" width="13" height="31" rx="6.5" fill={shell} /><circle cx="92.5" cy="117" r="7" fill={coral} /></g>
      </svg>
    </span>
  );
}
