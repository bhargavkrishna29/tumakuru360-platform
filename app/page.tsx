import type { Metadata } from 'next';
import Link from './components/Link';
import { businesses, inCategory } from './businesses';
import { categories } from './categories';
import { ContactOwner, Draft, Footer, Header, ReachUs } from './components/Chrome';
import { CityVideo } from './components/CityVideo';
import { HostButton } from './components/HostForm';
import { Photo } from './components/Photo';
import { T } from './components/T';
import { places } from './places';
import { freeMonths, managed, plans } from './plans';
import { site } from './site';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const steps = [
  { en: 'Send your details', kn: 'ವಿವರ ಕಳುಹಿಸಿ', textEn: 'Business name, phone number, prices and a few photos.', textKn: 'ಹೆಸರು, ಫೋನ್, ಬೆಲೆ ಮತ್ತು ಕೆಲವು ಚಿತ್ರಗಳನ್ನು ಕಳುಹಿಸಿ.' },
  { en: 'We build your website', kn: 'ನಾವು ವೆಬ್‌ಸೈಟ್ ಮಾಡುತ್ತೇವೆ', textEn: 'With your timings, map and a button that reaches you directly.', textKn: 'ಸಮಯ, ನಕ್ಷೆ ಮತ್ತು ನಿಮ್ಮನ್ನು ನೇರವಾಗಿ ತಲುಪುವ ಬಟನ್‌ನೊಂದಿಗೆ.' },
  { en: 'You approve, it goes live', kn: 'ಒಪ್ಪಿದ ಮೇಲೆ ಪ್ರಕಟ', textEn: 'Share your own link on WhatsApp, visiting cards and your shop board.', textKn: 'ನಿಮ್ಮ ಲಿಂಕ್ ಅನ್ನು ವಾಟ್ಸ್‌ಆ್ಯಪ್, ಕಾರ್ಡ್ ಮತ್ತು ಅಂಗಡಿ ಬೋರ್ಡ್‌ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ.' },
];

/** Counts real businesses only. */
function Count({ slug }: { slug: string }) {
  const n = inCategory(slug).filter((b) => !b.sample).length;
  return n ? <small><T en={`${n} listed`} kn={`${n} ವ್ಯಾಪಾರ`} /></small> : <small className="samples"><T en="Samples for now" kn="ಸದ್ಯಕ್ಕೆ ಮಾದರಿಗಳು" /></small>;
}

export default function Home() {
  return (
    <>
      <div className="hero">
        <CityVideo />
        <Header overlay />
        <div className="wrap hero-copy">
          <h1><T en="Your city. Everything connected." kn="ನಮ್ಮ ತುಮಕೂರು. ಎಲ್ಲವೂ ಒಂದೇ ಕಡೆ." /></h1>
          <p><T en="Find restaurants, marriage halls, builders, car rentals and more in Tumakuru." kn="ತುಮಕೂರಿನ ಹೋಟೆಲ್, ಕಲ್ಯಾಣ ಮಂಟಪ, ಬಿಲ್ಡರ್, ಕಾರು ಬಾಡಿಗೆ ಮತ್ತು ಇನ್ನಷ್ಟು ಹುಡುಕಿ." /></p>
          <form className="ask" action="/directory/" role="search">
            <input id="ask" type="search" name="q" placeholder=" " autoComplete="off" />
            <label htmlFor="ask"><T en="Try “dosa” or “plumber”" kn="ಉದಾ: ಹೋಟೆಲ್, ಕಾರು" /></label>
            <button type="submit"><T en="Search" kn="ಹುಡುಕಿ" /></button>
          </form>
          <p className="own"><T en="Own a business?" kn="ನಿಮ್ಮದು ವ್ಯಾಪಾರವೇ?" /> <Link href="/#list"><T en={`We build your page, free for ${freeMonths} months`} kn={`ನಿಮ್ಮ ಪುಟ ಮಾಡುತ್ತೇವೆ, ${freeMonths} ತಿಂಗಳು ಉಚಿತ`} /> <span aria-hidden="true">→</span></Link></p>
        </div>
      </div>

      <main>
        <section id="businesses" className="tint band">
          <div className="wrap">
            <div className="lead">
              <h2><T en="What do you need today?" kn="ಇಂದು ನಿಮಗೆ ಏನು ಬೇಕು?" /></h2>
              <p><T en="Open a block to see who’s there, with prices, timings and contact details." kn="ಒಂದು ಚೌಕ ತೆರೆಯಿರಿ. ಬೆಲೆ, ಸಮಯ ಮತ್ತು ಸಂಪರ್ಕ ನೋಡಿ." />{businesses.some((b) => b.sample) && <span className="pro"> <T en="The pages are samples for now." kn="ಸದ್ಯಕ್ಕೆ ಇರುವುದು ಮಾದರಿ ಪುಟಗಳು." /></span>}</p>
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

        <section id="list" className="navy band">
          <div className="wrap"><div className="panel">
            <div className="sell">
              <div>
                <h2><T en="We build your business website" kn="ನಿಮ್ಮ ವ್ಯಾಪಾರಕ್ಕೆ ವೆಬ್‌ಸೈಟ್ ಮಾಡುತ್ತೇವೆ" /></h2>
                <p><ReachUs /></p>
              </div>
              <ContactOwner />
            </div>
            <figure className="pro preview">
              {/* eslint-disable-next-line @next/next/no-img-element -- static export has no image optimizer */}
              <img src="/photos/preview-1400.webp" srcSet="/photos/preview-700.webp 700w, /photos/preview-1400.webp 1400w" sizes="(max-width: 1000px) 92vw, 640px" width={1400} height={960} loading="lazy" decoding="async" alt="A marriage hall’s website on a laptop and a restaurant’s website on a phone" />
              <figcaption><T en="Sample websites we made" kn="ನಾವು ಮಾಡಿದ ಮಾದರಿ ವೆಬ್‌ಸೈಟ್‌ಗಳು" /></figcaption>
            </figure>
            <ol className="steps">
              {steps.map((s) => <li key={s.en}><h3><T en={s.en} kn={s.kn} /></h3><p><T en={s.textEn} kn={s.textKn} /></p></li>)}
            </ol>
          </div></div>
        </section>

        <section id="prices" className="wrap band">
          <div className="lead">
            <h2><T en="Try it free first" kn="ಮೊದಲು ಉಚಿತವಾಗಿ ನೋಡಿ" /> <Draft /></h2>
            <p><T en="Nothing to pay at the start. Keep it only if you like it." kn="ಆರಂಭದಲ್ಲಿ ಏನೂ ಕೊಡಬೇಕಿಲ್ಲ. ಇಷ್ಟವಾದರೆ ಮಾತ್ರ ಮುಂದುವರಿಸಿ." /></p>
          </div>
          <div className="plans">
            {plans.map((p) => (
              <div className="plan" key={p.en}>
                <h3><T en={p.en} kn={p.kn} /></h3>
                <p><strong><T en={p.offerEn} kn={p.offerKn} /></strong> <T en={p.thenEn} kn={p.thenKn} /></p>
                <ul>{p.items.map((x) => <li key={x.en}><T en={x.en} kn={x.kn} /></li>)}</ul>
                <HostButton className="btn"><T en={p.buttonEn} kn={p.buttonKn} /></HostButton>
              </div>
            ))}
          </div>
          <div className="managed">
            <h3><T en="With both, we manage everything" kn="ಎರಡರಲ್ಲೂ ಎಲ್ಲವನ್ನೂ ನಾವೇ ನೋಡಿಕೊಳ್ಳುತ್ತೇವೆ" /></h3>
            <dl>{managed.map((m) => <div key={m.en}><dt><T en={m.en} kn={m.kn} /></dt><dd><T en={m.textEn} kn={m.textKn} /></dd></div>)}</dl>
          </div>
        </section>

        <section id="about" className="wrap band about">
          <div>
            {(['city', 'night'] as const).map((look) => (
              // eslint-disable-next-line @next/next/no-img-element -- static export has no image optimizer
              <img key={look} className={`for-${look}`} src={`/photos/shop-${look}-1280.webp`} srcSet={`/photos/shop-${look}-640.webp 640w, /photos/shop-${look}-1280.webp 1280w`} sizes="(max-width: 800px) 92vw, 600px" width={1280} height={1052} loading="lazy" decoding="async" alt="A small restaurant in Tumakuru, with a phone beside it showing the restaurant’s own website" />
            ))}
          </div>
          <div>
            <h2><T en="Your shop, on every phone" kn="ನಿಮ್ಮ ಅಂಗಡಿ, ಪ್ರತಿ ಫೋನ್‌ನಲ್ಲಿ" /> <Draft /></h2>
            <p><T en="We’re Bhargav Engineering, from Tumakuru, with 15 years of experience in IT. We run Tumakuru360." kn="ನಾವು ತುಮಕೂರಿನವರು. ತುಮಕೂರು360 ಅನ್ನು ಭಾರ್ಗವ್ ಇಂಜಿನಿಯರಿಂಗ್ ನಡೆಸುತ್ತಿದೆ. ಐಟಿಯಲ್ಲಿ ನಮಗೆ 15 ವರ್ಷಗಳ ಅನುಭವವಿದೆ." /></p>
            <p><T en="Many good shops here can’t be found online. We want every business in our city, big or small, to have a page its customers can find." kn="ಇಲ್ಲಿನ ಅನೇಕ ಒಳ್ಳೆಯ ಅಂಗಡಿಗಳು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಸಿಗುವುದಿಲ್ಲ. ನಮ್ಮ ಊರಿನ ಪ್ರತಿ ವ್ಯಾಪಾರವೂ ಗ್ರಾಹಕರಿಗೆ ಸುಲಭವಾಗಿ ಸಿಗಬೇಕು ಎಂಬುದು ನಮ್ಮ ಆಸೆ." /></p>
            <p><a href={site.companyUrl}><T en="See our company website" kn="ನಮ್ಮ ಕಂಪನಿಯ ವೆಬ್‌ಸೈಟ್ ನೋಡಿ" /> <span aria-hidden="true">→</span></a></p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
