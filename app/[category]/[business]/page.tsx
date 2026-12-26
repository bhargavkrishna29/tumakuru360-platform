import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { businesses, type Block, type Business } from '../../businesses';
import { categories } from '../../categories';
import { ContactOwner } from '../../components/Chrome';
import { Photo } from '../../components/Photo';
import { T } from '../../components/T';
import { site, whatsappHref } from '../../site';

type Props = { params: Promise<{ category: string; business: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return businesses.map((b) => ({ category: b.category, business: b.slug })); }

const find = async (params: Props['params']) => {
  const { category, business } = await params;
  return businesses.find((b) => b.category === category && b.slug === business);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = await find(params);
  if (!b) return {};
  return {
    title: b.sample ? `${b.name} (sample page)` : `${b.name}, Tumakuru`,
    description: b.intro,
    alternates: { canonical: `/${b.category}/${b.slug}/` },
    // Made-up businesses stay out of search results.
    robots: { index: !b.sample, follow: true },
  };
}

/** Where the main button goes: WhatsApp, then phone. Samples only scroll to the contact section. */
function actionHref(b: Business): string {
  if (b.sample) return '#contact';
  if (b.whatsapp) return whatsappHref(b.whatsapp, `Hello ${b.name}, I found you on ${site.name}.`);
  if (b.phone) return `tel:${b.phone.replace(/[^+\d]/g, '')}`;
  return '#contact';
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
    case 'fleet':
      return (
        <section className="s-wrap s-band" id="more">
          <h2>{b.title}</h2>
          <p className="s-note">{b.note}</p>
          <ul className="s-fleet">
            {b.items.map((x) => (
              <li key={x.name}>
                <Photo id={x.photo} alt={x.name} sizes="(max-width: 620px) 92vw, 560px" />
                <h3>{x.name}</h3>
                <p>{x.detail}</p>
                <dl><div><dt>With driver</dt><dd>{x.withDriver}</dd></div><div><dt>Self-drive</dt><dd>{x.selfDrive}</dd></div></dl>
              </li>
            ))}
          </ul>
        </section>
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

export default async function BusinessPage({ params }: Props) {
  const b = await find(params);
  if (!b) notFound();
  const c = categories.find((x) => x.slug === b.category)!;
  const href = actionHref(b);
  const away = href.startsWith('https') ? { target: '_blank', rel: 'noopener' } : {};
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${b.name}, ${b.address}`)}`;

  return (
    <>
      <div className="ribbon">
        <Link href="/" className="home">Tumakuru<b>360</b></Link>
        <Link href={`/${c.slug}/`}><span aria-hidden="true">← </span><T en={c.label} kn={c.kn} /></Link>
        {b.sample && <p><T en="Sample page. Not a real business." kn="ಇದು ಮಾದರಿ ಪುಟ. ನಿಜವಾದ ವ್ಯಾಪಾರವಲ್ಲ." /></p>}
        <Link href="/#list" className="btn"><T en="List yours" kn="ನಿಮ್ಮದನ್ನು ಸೇರಿಸಿ" /></Link>
      </div>

      <div className={`sample theme-${b.theme} hero-${b.hero}`}>
        <header className="s-nav s-wrap">
          <strong>{b.name}</strong>
          <a className="s-btn" href={href} {...away}>{b.action}</a>
        </header>
        <main>
          <section className="s-hero">
            <Photo id={b.photo} eager sizes={b.hero === 'split' ? '(max-width: 800px) 100vw, 50vw' : '100vw'} />
            <div className="s-hero-copy">
              <p className="s-kn" lang="kn">{b.kn}</p>
              <h1>{b.headline}</h1>
              <p>{b.intro}</p>
              <a className="s-btn" href={href} {...away}>{b.action}</a>
            </div>
          </section>
          {b.blocks.map((x, n) => <Section b={x} key={n} />)}
          <section className="s-contact" id="contact">
            <div className="s-wrap s-band">
              <div>
                <h2>{b.action}</h2>
                {b.sample
                  ? <p>On a real listing, this button opens a WhatsApp chat or a call with the owner. This sample takes no bookings, orders or payments.</p>
                  : <p className="s-reach">
                      {b.whatsapp && <a className="s-btn" href={whatsappHref(b.whatsapp, `Hello ${b.name}, I found you on ${site.name}.`)} target="_blank" rel="noopener">WhatsApp</a>}
                      {b.phone && <a className="s-btn" href={`tel:${b.phone.replace(/[^+\d]/g, '')}`}>Call {b.phone}</a>}
                      <a className="s-btn" href={map} target="_blank" rel="noopener">Directions</a>
                    </p>}
              </div>
              <dl>
                {b.hours.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                <div><dt>Address</dt><dd>{b.address}</dd></div>
              </dl>
            </div>
          </section>
        </main>
      </div>

      <section className="navy band">
        <div className="wrap sell">
          <div>
            <h2><T en="Want a page like this?" kn="ನಿಮಗೂ ಇಂಥ ಪುಟ ಬೇಕೇ?" /></h2>
            <p><T en={<>Your business can live at <span className="url">{site.domain}/{c.slug}/your-name</span></>} kn={<>ನಿಮ್ಮ ವ್ಯಾಪಾರದ ವಿಳಾಸ: <span className="url">{site.domain}/{c.slug}/your-name</span></>} /></p>
          </div>
          <ContactOwner category={c.label} />
        </div>
      </section>
    </>
  );
}
