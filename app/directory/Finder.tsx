'use client';
import { useEffect, useState } from 'react';
import { businesses } from '../businesses';
import { categories } from '../categories';
import { BusinessTile } from '../components/BusinessTile';
import { T } from '../components/T';

const label = new Map(categories.map((c) => [c.slug, `${c.label} ${c.kn}`]));

export function Finder() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  // Supports links such as /directory/?category=restaurants
  useEffect(() => {
    const key = new URLSearchParams(location.search).get('category');
    if (key && label.has(key)) setCategory(key);
  }, []);

  const q = query.trim().toLowerCase();
  const shown = businesses.filter((b) =>
    (category === 'all' || b.category === category) &&
    [b.name, b.kn, b.intro, label.get(b.category)].join(' ').toLowerCase().includes(q));

  return (
    <>
      <div className="finder">
        <input type="search" id="find" aria-label="Search businesses" placeholder="Search: dosa, car, ರುಚಿ" value={query} onChange={(e) => setQuery(e.target.value)} />
        <div className="chips" role="group" aria-label="Category">
          <button type="button" aria-pressed={category === 'all'} onClick={() => setCategory('all')}><T en="All" kn="ಎಲ್ಲಾ" /></button>
          {categories.map((c) => (
            <button type="button" key={c.slug} aria-pressed={category === c.slug} onClick={() => setCategory(c.slug)}><T en={c.label} kn={c.kn} /></button>
          ))}
        </div>
      </div>
      <div className="tiles">{shown.map((b) => <BusinessTile b={b} key={b.slug} />)}</div>
      <p role="status" className="none">{shown.length === 0 && <T en="Nothing matches that yet. Try another word, or clear the search." kn="ಯಾವುದೂ ಸಿಗಲಿಲ್ಲ. ಬೇರೆ ಪದ ಪ್ರಯತ್ನಿಸಿ." />}</p>
    </>
  );
}
