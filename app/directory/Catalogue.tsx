'use client';
import { useEffect, useState } from 'react';
import { DesignTile } from '../components/DesignTile';
import { T } from '../components/T';
import { designs } from '../designs';

export function Catalogue() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  // Supports links such as /directory/?category=restaurants
  useEffect(() => {
    const key = new URLSearchParams(location.search).get('category');
    if (key && designs.some((d) => d.category === key)) setCategory(key);
  }, []);

  const q = query.trim().toLowerCase();
  const shown = designs.filter((d) =>
    (category === 'all' || d.category === category) &&
    [d.name, d.kn, d.label, d.labelKn, d.intro, ...d.includes].join(' ').toLowerCase().includes(q));

  return (
    <>
      <div className="finder">
        <input type="search" id="find" aria-label="Search designs" placeholder="Search: menu, clinic, ನಮ್ಮ ರುಚಿ" value={query} onChange={(e) => setQuery(e.target.value)} />
        <div className="chips" role="group" aria-label="Business type">
          <button type="button" aria-pressed={category === 'all'} onClick={() => setCategory('all')}><T en="All" kn="ಎಲ್ಲಾ" /></button>
          {designs.map((d) => (
            <button type="button" key={d.kind} aria-pressed={category === d.category} onClick={() => setCategory(d.category)}><T en={d.label} kn={d.labelKn} /></button>
          ))}
        </div>
      </div>
      <div className="tiles">{shown.map((d) => <DesignTile d={d} key={d.kind} />)}</div>
      <p role="status" className="none">{shown.length === 0 && <T en="No design matches that. Clear the search, or ask us for one." kn="ಯಾವುದೂ ಸಿಗಲಿಲ್ಲ. ಬೇರೆ ಪದ ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ ನಮ್ಮನ್ನು ಕೇಳಿ." />}</p>
    </>
  );
}
