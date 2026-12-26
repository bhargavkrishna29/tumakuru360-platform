import type { Metadata } from 'next';
import Link from 'next/link';
import { inCategory } from './businesses';
import { categories } from './categories';
import { ContactOwner, Footer, Header } from './components/Chrome';
import { Photo } from './components/Photo';
import { T } from './components/T';
import { places } from './places';
import { site } from './site';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const steps = [
  { en: 'Email us', kn: 'ಇಮೇಲ್ ಮಾಡಿ', textEn: 'Send your business name, phone number, prices and a few photos.', textKn: 'ಹೆಸರು, ಫೋನ್, ಬೆಲೆ ಮತ್ತು ಕೆಲವು ಚಿತ್ರಗಳನ್ನು ಕಳುಹಿಸಿ.' },
  { en: 'We make your page', kn: 'ನಾವು ಪುಟ ಮಾಡುತ್ತೇವೆ', textEn: 'With your timings, map and a button that reaches you directly.', textKn: 'ಸಮಯ, ನಕ್ಷೆ ಮತ್ತು ನಿಮ್ಮನ್ನು ನೇರವಾಗಿ ತಲುಪುವ ಬಟನ್‌ನೊಂದಿಗೆ.' },
  { en: 'You approve, it goes live', kn: 'ಒಪ್ಪಿದ ಮೇಲೆ ಪ್ರಕಟ', textEn: 'Share your own link on WhatsApp, visiting cards and your shop board.', textKn: 'ನಿಮ್ಮ ಲಿಂಕ್ ಅನ್ನು ವಾಟ್ಸ್‌ಆ್ಯಪ್, ಕಾರ್ಡ್ ಮತ್ತು ಅಂಗಡಿ ಬೋರ್ಡ್‌ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ.' },
];

/** Counts real businesses only. */
function Count({ slug }: { slug: string }) {
  const n = inCategory(slug).filter((b) => !b.sample).length;
  return <small>{n ? <T en={`${n} listed`} kn={`${n} ವ್ಯಾಪಾರ`} /> : <T en="Samples for now" kn="ಸದ್ಯಕ್ಕೆ ಮಾದರಿಗಳು" />}</small>;
}

export default function Home() {
  return (
    <>
      <div className="hero">
        <Photo id="devarayanadurga" eager className="hero-photo" />
        <Header overlay />
        <div className="wrap hero-copy">
          <h1><T en="Your city. Everything connected." kn="ನಮ್ಮ ತುಮಕೂರು. ಎಲ್ಲವೂ ಒಂದೇ ಕಡೆ." /></h1>
          <p><T en="Find restaurants, marriage halls, builders, car rentals and more in Tumakuru." kn="ತುಮಕೂರಿನ ಹೋಟೆಲ್, ಕಲ್ಯಾಣ ಮಂಟಪ, ಬಿಲ್ಡರ್, ಕಾರು ಬಾಡಿಗೆ ಮತ್ತು ಇನ್ನಷ್ಟು ಹುಡುಕಿ." /></p>
          <div className="actions">
            <a className="btn" href="#businesses"><T en="Find a business" kn="ವ್ಯಾಪಾರ ಹುಡುಕಿ" /></a>
            <a className="btn ghost" href="#list"><T en="List your business" kn="ನಿಮ್ಮ ವ್ಯಾಪಾರ ಸೇರಿಸಿ" /></a>
          </div>
        </div>
      </div>

      <main>
        <section id="landmarks" className="wrap band">
          <div className="lead">
            <h2><T en="Around Tumakuru" kn="ನಮ್ಮ ಊರು. ನಮ್ಮ ಹೆಮ್ಮೆ." /></h2>
            <p><T en="Hill forts, forest springs and temples, all within a day trip of Tumakuru. Tap a place to plan a visit." kn="ಬೆಟ್ಟ, ಕೋಟೆ, ಚಿಲುಮೆ ಮತ್ತು ದೇವಾಲಯಗಳು. ಭೇಟಿಗೆ ಒಂದು ತಾಣವನ್ನು ಆರಿಸಿ." /></p>
          </div>
          <div className="places">
            {places.map((p) => (
              <Link href={`/places/${p.slug}/`} className="place" key={p.slug}>
                <Photo id={p.photo} sizes="(max-width: 620px) 92vw, (max-width: 1000px) 60vw, 720px" />
                <span className="place-text">
                  <strong><T en={p.name} kn={p.kn} /></strong>
                  <span><T en={p.line} kn={p.lineKn} /></span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section id="businesses" className="tint band">
          <div className="wrap">
            <div className="lead">
              <h2><T en="What do you need today?" kn="ಇಂದು ನಿಮಗೆ ಏನು ಬೇಕು?" /></h2>
              <p><T en="Open a block to see who’s there, with prices, timings and contact details." kn="ಒಂದು ಚೌಕ ತೆರೆಯಿರಿ. ಬೆಲೆ, ಸಮಯ ಮತ್ತು ಸಂಪರ್ಕ ನೋಡಿ." /></p>
            </div>
            <div className="cats">
              {categories.map((c) => (
                <Link href={`/${c.slug}/`} className="cat" key={c.slug}>
                  <Photo id={c.photo} alt="" sizes="(max-width: 800px) 46vw, 300px" />
                  <strong><T en={c.label} kn={c.kn} /></strong>
                  <span><T en={c.line} kn={c.lineKn} /></span>
                  <Count slug={c.slug} />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="list" className="navy band">
          <div className="wrap">
            <div className="sell">
              <div>
                <h2><T en="Host your business here" kn="ನಿಮ್ಮ ವ್ಯಾಪಾರ ಇಲ್ಲಿರಲಿ" /></h2>
                <p><T en={<>Get your own page and your own link, like <Link className="url" href="/restaurants/ruchi-restaurant/">{site.domain}/restaurants/ruchi-restaurant</Link></>} kn={<>ನಿಮ್ಮದೇ ಪುಟ, ನಿಮ್ಮದೇ ಲಿಂಕ್. ಉದಾಹರಣೆಗೆ <Link className="url" href="/restaurants/ruchi-restaurant/">{site.domain}/restaurants/ruchi-restaurant</Link></>} /></p>
              </div>
              <ContactOwner />
            </div>
            <ol className="steps">
              {steps.map((s) => <li key={s.en}><h3><T en={s.en} kn={s.kn} /></h3><p><T en={s.textEn} kn={s.textKn} /></p></li>)}
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
