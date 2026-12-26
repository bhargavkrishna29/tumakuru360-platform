import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { EnquireButton, Footer, Header } from '../../components/Chrome';
import { Photo } from '../../components/Photo';
import { T } from '../../components/T';
import { photos } from '../../photos';
import { places } from '../../places';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return places.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = places.find((x) => x.slug === slug);
  return p ? { title: `${p.name}, near Tumakuru`, description: `${p.line} ${p.distance}.`, alternates: { canonical: `/places/${slug}/` } } : {};
}

export default async function PlacePage({ params }: Props) {
  const { slug } = await params;
  const p = places.find((x) => x.slug === slug);
  if (!p) notFound();
  const credit = photos[p.photo];
  return (
    <>
      <Header />
      <main>
        <div className="wrap place-page">
          <figure>
            <Photo id={p.photo} eager sizes="(max-width: 1000px) 100vw, 1200px" />
            <figcaption>Photo: <a href={credit.page}>{credit.artist}</a>, {credit.licence}</figcaption>
          </figure>
          <div className="place-body">
            <div>
              <h1><T en={p.name} kn={p.kn} /></h1>
              {p.about.map((t) => <p key={t}>{t}</p>)}
            </div>
            <aside>
              <p className="dist">{p.distance}</p>
              <ul>{p.goodFor.map((g) => <li key={g}>{g}</li>)}</ul>
              <a className="btn" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.map)}`} target="_blank" rel="noopener"><T en="Get directions" kn="ದಾರಿ ತೋರಿಸಿ" /></a>
            </aside>
          </div>
        </div>
        <section className="designs band">
          <div className="wrap sell">
            <div>
              <h2><T en={`Run a stay, hotel or shop near ${p.name}?`} kn="ಇಲ್ಲಿ ಹತ್ತಿರ ವ್ಯಾಪಾರ ನಡೆಸುತ್ತಿದ್ದೀರಾ?" /></h2>
              <p><T en="Visitors look you up before they leave home. See what your website could look like." kn="ಪ್ರವಾಸಿಗರು ಹೊರಡುವ ಮೊದಲೇ ನಿಮ್ಮನ್ನು ಹುಡುಕುತ್ತಾರೆ. ಮಾದರಿ ವೆಬ್‌ಸೈಟ್ ನೋಡಿ." /></p>
            </div>
            <div className="actions">
              <Link className="btn" href="/demo/homestay/"><T en="See the homestay site" kn="ಹೋಂಸ್ಟೇ ಮಾದರಿ ನೋಡಿ" /></Link>
              <EnquireButton className="btn ghost" message={`Hello Tumakuru360, I run a business near ${p.name} and want a website.`} />
            </div>
          </div>
        </section>
        <nav className="wrap band more" aria-label="More places">
          {places.filter((x) => x.slug !== slug).map((x) => (
            <Link href={`/places/${x.slug}/`} key={x.slug}><Photo id={x.photo} alt="" sizes="(max-width: 620px) 92vw, 380px" /><strong><T en={x.name} kn={x.kn} /></strong></Link>
          ))}
        </nav>
      </main>
      <Footer />
    </>
  );
}
