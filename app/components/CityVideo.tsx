'use client';

import { useEffect, useRef, useState } from 'react';
import { T } from './T';

/**
 * The film behind the home page heading, made from our own landmark and category photos.
 * It waits for a tap if the visitor asked for less motion or is saving data. The photo behind it is its first frame.
 */
export function CityVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!saving && !matchMedia('(prefers-reduced-motion: reduce)').matches) video.current?.play().catch(() => {});
  }, []);

  return (
    <>
      <video ref={video} className="hero-photo" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        <source media="(max-aspect-ratio: 4/5)" src="/video/city-tall.mp4" type="video/mp4" />
        <source src="/video/city.mp4" type="video/mp4" />
      </video>
      <button type="button" className="hero-pause" onClick={() => (playing ? video.current?.pause() : video.current?.play())}>
        {playing ? <T en="Pause video" kn="ವಿಡಿಯೋ ನಿಲ್ಲಿಸಿ" /> : <T en="Play video" kn="ವಿಡಿಯೋ ಪ್ಲೇ ಮಾಡಿ" />}
      </button>
    </>
  );
}
