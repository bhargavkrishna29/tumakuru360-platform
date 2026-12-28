'use client';

import { useEffect, useRef, useState } from 'react';
import { T } from './T';

/** The animated film behind the home page heading. It waits for a tap if the visitor asked for less motion, is saving data or is on 2G or 3G. */
export function CityVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [look, setLook] = useState('');

  useEffect(() => {
    const read = () => { setPlaying(false); setLook(document.documentElement.dataset.look ?? 'city'); };
    read();
    addEventListener('modechange', read);
    return () => removeEventListener('modechange', read);
  }, []);
  useEffect(() => {
    if (!look) return;
    const net = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const slow = net?.saveData || /2g|3g/.test(net?.effectiveType ?? '');
    if (!slow && !matchMedia('(prefers-reduced-motion: reduce)').matches) video.current?.play().catch(() => {});
  }, [look]);

  return (
    <>
      <div className="hero-photo hero-still" />
      {look && (
        <video key={look} ref={video} className="hero-photo" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}>
          <source media="(max-aspect-ratio: 4/5)" src={`/video/${look}-tall.mp4`} type="video/mp4" />
          <source src={`/video/${look}.mp4`} type="video/mp4" />
        </video>
      )}
      <button type="button" className="hero-pause" onClick={() => (playing ? video.current?.pause() : video.current?.play())}>
        {playing ? <T en="Pause video" kn="ವಿಡಿಯೋ ನಿಲ್ಲಿಸಿ" /> : <T en="Play video" kn="ವಿಡಿಯೋ ಪ್ಲೇ ಮಾಡಿ" />}
      </button>
    </>
  );
}
