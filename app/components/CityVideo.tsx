'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { T } from './T';

/** True when the visitor's device asks for less motion or less data. Then the film waits for the Play button. */
function wantsStill() {
  const net = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return Boolean(net?.saveData) || /2g/.test(net?.effectiveType ?? '') || matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** The animated film behind the home page heading. It keeps playing until the visitor presses Pause. */
export function CityVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [look, setLook] = useState('');

  const resume = useCallback(() => {
    if (!stopped.current && !document.hidden && video.current?.paused) video.current.play().catch(() => {});
  }, []);

  useEffect(() => {
    stopped.current = wantsStill();
    const read = () => { setPlaying(false); setLook(document.documentElement.dataset.look ?? 'city'); };
    read();
    addEventListener('modechange', read);
    // Browsers stop the film when the visitor leaves, and may not restart it on Back or on returning to the tab.
    addEventListener('pageshow', resume);
    document.addEventListener('visibilitychange', resume);
    // Phones in battery saver allow it only after a tap, so the first tap anywhere starts it.
    addEventListener('click', resume);
    addEventListener('touchend', resume);
    return () => {
      removeEventListener('modechange', read);
      removeEventListener('pageshow', resume);
      document.removeEventListener('visibilitychange', resume);
      removeEventListener('click', resume);
      removeEventListener('touchend', resume);
    };
  }, [resume]);
  useEffect(() => { if (look) resume(); }, [look, resume]);

  const toggle = () => {
    stopped.current = playing;
    if (playing) video.current?.pause(); else resume();
  };

  return (
    <>
      <div className="hero-photo hero-still" />
      {look && (
        <video key={look} ref={video} className="hero-photo" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}>
          <source media="(max-aspect-ratio: 4/5)" src={`/video/${look}-tall.mp4`} type="video/mp4" />
          <source src={`/video/${look}.mp4`} type="video/mp4" />
        </video>
      )}
      <button type="button" className="hero-pause" onClick={(e) => { e.stopPropagation(); toggle(); }} onTouchEnd={(e) => e.stopPropagation()}>
        {playing ? <T en="Pause video" kn="ವಿಡಿಯೋ ನಿಲ್ಲಿಸಿ" /> : <T en="Play video" kn="ವಿಡಿಯೋ ಪ್ಲೇ ಮಾಡಿ" />}
      </button>
    </>
  );
}
