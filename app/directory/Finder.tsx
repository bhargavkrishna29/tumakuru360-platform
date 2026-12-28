'use client';
import { useEffect, useState } from 'react';
import { businesses } from '../businesses';
import { categories } from '../categories';
import { BusinessTile } from '../components/BusinessTile';
import { T } from '../components/T';

const label = new Map(categories.map((c) => [c.slug, `${c.label} ${c.kn} ${c.line} ${c.lineKn}`]));

/** Every word a visitor can read in a block (menus, prices, services), so searching "dosa" finds the restaurant. */
const words = (x: unknown): string =>
  typeof x === 'string' ? x : x && typeof x === 'object'
    ? Object.entries(x).map(([key, value]) => (key === 'type' || key === 'photo' ? '' : words(value))).join(' ') : '';

const searchText = new Map(businesses.map((b) => [b, [b.name, b.kn, b.headline, b.intro, label.get(b.category), words(b.blocks)].join(' ').toLowerCase()]));

export function Finder() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  // The search box on the home page opens /directory/?q=dosa. Links such as ?category=restaurants work too.
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const key = params.get('category');
    setQuery(params.get('q') ?? '');
    if (key && label.has(key)) setCategory(key);
  }, []);

  const q = query.trim().toLowerCase();
  const shown = businesses.filter((b) =>
    (category === 'all' || b.category === category) &&
    searchText.get(b)!.includes(q));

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
