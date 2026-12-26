import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { EnquireButton } from '../../components/Chrome';
import { Photo } from '../../components/Photo';
import { T } from '../../components/T';
import { designs, type Block } from '../../designs';

type Props = { params: Promise<{ kind: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return designs.map((d) => ({ kind: d.kind })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kind } = await params;
  const d = designs.find((x) => x.kind === kind);
  // Made-up businesses stay out of search results.
  return { title: d ? `${d.name} (sample website)` : 'Sample website', robots: { index: false, follow: true } };
}

function Section({ b }: { b: Block }) {
  switch (b.type) {
    case 'prices':
      return (
        <section className="s-wrap s-band" id="more">
          <h2>{b.title}</h2>
          {b.note && <p className="s-note">{b.note}</p>}
          <div className="s-prices">
            {b.groups.map((g) => (
              <div key={g.name}>
                <h3>{g.name}</h3>
                <ul>{g.items.map(([n, detail, price]) => <li key={n}><span><b>{n}</b><small>{detail}</small></span><em>{price}</em></li>)}</ul>
              </div>
            ))}
          </div>
        </section>
      );
    case 'facts':
      return <section className="s-facts" id="more"><dl className="s-wrap">{b.items.map(([v, l]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl></section>;
    case 'table':
      return (
        <section className="s-wrap s-band" id="more">
          <h2>{b.title}</h2>
          <table>
            <thead><tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{b.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => i ? <td key={i}>{c}</td> : <th key={i} scope="row">{c}</th>)}</tr>)}</tbody>
          </table>
        </section>
      );
    case 'features':
      return (
        <section className="s-soft"><div className="s-wrap s-band s-features">
          <h2>{b.title}</h2>
          <dl>{b.items.map(([t, x]) => <div key={t}><dt>{t}</dt><dd>{x}</dd></div>)}</dl>
        </div></section>
      );
    case 'photo':
      return (
        <section className="s-photo">
          <Photo id={b.photo} sizes="(max-width: 800px) 100vw, 60vw" />
          <div><h2>{b.title}</h2><p>{b.text}</p></div>
        </section>
      );
  }
}

export default async function Demo({ params }: Props) {
  const { kind } = await params;
  const i = designs.findIndex((x) => x.kind === kind);
  if (i < 0) notFound();
  const d = designs[i];
  const next = designs[(i + 1) % designs.length];
  const ask = `Hello Tumakuru360, I like the ${d.name} design (${d.label}). I want a website like this for my business.`;

  return (
    <>
      <div className="ribbon">
        <Link href="/#designs"><span aria-hidden="true">←</span> Tumakuru<b>360</b></Link>
        <p><T en="Sample website. Not a real business." kn="ಇದು ಮಾದರಿ ವೆಬ್‌ಸೈಟ್. ನಿಜವಾದ ವ್ಯಾಪಾರವಲ್ಲ." /></p>
        <EnquireButton message={ask}><T en="Get this website" kn="ಈ ವೆಬ್‌ಸೈಟ್ ಪಡೆಯಿರಿ" /></EnquireButton>
      </div>

      <div className={`sample theme-${d.kind} hero-${d.hero}`}>
        <header className="s-nav s-wrap">
          <strong>{d.name}</strong>
          <a className="s-btn" href="#contact">{d.action}</a>
        </header>
        <main>
          <section className="s-hero">
            <Photo id={d.photo} eager sizes={d.hero === 'split' ? '(max-width: 800px) 100vw, 50vw' : '100vw'} />
            <div className="s-hero-copy">
              <p className="s-kn" lang="kn">{d.kn}</p>
              <h1>{d.headline}</h1>
              <p>{d.intro}</p>
              <a className="s-btn" href="#contact">{d.action}</a>
            </div>
          </section>
          {d.blocks.map((b, n) => <Section b={b} key={n} />)}
          <section className="s-contact" id="contact">
            <div className="s-wrap s-band">
              <div>
                <h2>{d.action}</h2>
                <p>On your website, this button opens a WhatsApp chat or a call with you. This sample takes no bookings, orders or payments.</p>
              </div>
              <dl>
                {d.hours.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                <div><dt>Address</dt><dd>Your street, Tumakuru</dd></div>
              </dl>
            </div>
          </section>
        </main>
      </div>

      <section className="buy band">
        <div className="wrap sell">
          <div>
            <h2><T en="Want this for your business?" kn="ನಿಮ್ಮ ವ್ಯಾಪಾರಕ್ಕೂ ಇಂಥದ್ದೇ ಬೇಕೇ?" /></h2>
            <p><T en="We’ll put in your name, photos, prices and timings, and change what doesn’t suit you." kn="ನಿಮ್ಮ ಹೆಸರು, ಚಿತ್ರ, ಬೆಲೆ ಮತ್ತು ಸಮಯ ಹಾಕಿ, ನಿಮಗೆ ಬೇಕಾದಂತೆ ಬದಲಿಸಿಕೊಡುತ್ತೇವೆ." /></p>
            <ul className="ticks">{d.includes.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="actions">
            <EnquireButton message={ask} />
            <Link className="btn ghost" href={`/demo/${next.kind}/`}><T en={`Next sample: ${next.label}`} kn={`ಮುಂದಿನ ಮಾದರಿ: ${next.labelKn}`} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
