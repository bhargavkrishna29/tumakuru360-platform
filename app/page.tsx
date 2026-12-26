import type { Metadata } from 'next';
import Link from 'next/link';
import { EnquireButton, Footer, Header } from './components/Chrome';
import { DesignTile } from './components/DesignTile';
import { EnquiryForm } from './components/EnquiryForm';
import { Photo } from './components/Photo';
import { T } from './components/T';
import { designs } from './designs';
import { places } from './places';
import { hasWhatsApp, site } from './site';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const steps = [
  { en: 'Open the samples', kn: 'ಮಾದರಿಗಳನ್ನು ನೋಡಿ', textEn: 'Tap around as your customers would. Note what you like and what you’d change.', textKn: 'ನಿಮ್ಮ ಗ್ರಾಹಕರಂತೆ ಬಳಸಿ ನೋಡಿ. ಇಷ್ಟವಾದದ್ದನ್ನು ಗುರುತಿಸಿ.' },
  { en: 'Send us your details', kn: 'ನಿಮ್ಮ ವಿವರ ಕಳುಹಿಸಿ', textEn: 'Your business name, photos, prices and timings. We’ll reply with a quote.', textKn: 'ಹೆಸರು, ಚಿತ್ರಗಳು, ಬೆಲೆ ಮತ್ತು ಸಮಯ ಕಳುಹಿಸಿ. ನಾವು ದರ ತಿಳಿಸುತ್ತೇವೆ.' },
  { en: 'Check it, then go live', kn: 'ಪರಿಶೀಲಿಸಿ, ಪ್ರಕಟಿಸಿ', textEn: 'You see the finished site first. It goes online when you say it’s right.', textKn: 'ಮೊದಲು ನೀವು ನೋಡಿ. ನೀವು ಒಪ್ಪಿದ ಮೇಲೆ ಮಾತ್ರ ಪ್ರಕಟವಾಗುತ್ತದೆ.' },
];

export default function Home() {
  return (
    <>
      <div className="hero">
        <Photo id="devarayanadurga" eager className="hero-photo" />
        <Header overlay />
        <div className="wrap hero-copy">
          <h1><T en="Put your business on the Tumakuru map." kn="ನಿಮ್ಮ ವ್ಯಾಪಾರ, ಇಡೀ ತುಮಕೂರಿಗೆ ಕಾಣಲಿ." /></h1>
          <p>
            <T
              en="We build websites for the city’s restaurants, clinics, shops and marriage halls. Open a sample, pick the one you like, and we’ll make it yours."
              kn="ಹೋಟೆಲ್, ಕ್ಲಿನಿಕ್, ಅಂಗಡಿ ಮತ್ತು ಕಲ್ಯಾಣ ಮಂಟಪಗಳಿಗೆ ನಾವು ವೆಬ್‌ಸೈಟ್ ಮಾಡಿಕೊಡುತ್ತೇವೆ. ಮಾದರಿ ನೋಡಿ, ಇಷ್ಟವಾದದ್ದನ್ನು ಆರಿಸಿ."
            />
          </p>
          <div className="actions">
            <a className="btn" href="#designs"><T en="See website designs" kn="ವಿನ್ಯಾಸಗಳನ್ನು ನೋಡಿ" /></a>
            <EnquireButton className="btn ghost" message="Hello Tumakuru360, I want a website for my business." />
          </div>
        </div>
      </div>

      <main>
        <section id="landmarks" className="wrap band">
          <div className="lead">
            <h2><T en="The city we build for" kn="ನಮ್ಮ ಊರು. ನಮ್ಮ ಹೆಮ್ಮೆ." /></h2>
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

        <section id="designs" className="designs band">
          <div className="wrap">
            <div className="lead">
              <h2><T en="Find your business. Open its website." kn="ನಿಮ್ಮ ವ್ಯಾಪಾರದ ವೆಬ್‌ಸೈಟ್ ತೆರೆದು ನೋಡಿ." /></h2>
              <p><T en="Each block opens a complete sample site. The businesses are made up; the design can be yours." kn="ಪ್ರತಿ ಚೌಕವೂ ಒಂದು ಪೂರ್ಣ ಮಾದರಿ ವೆಬ್‌ಸೈಟ್ ತೆರೆಯುತ್ತದೆ. ಇವು ಕಾಲ್ಪನಿಕ ವ್ಯಾಪಾರಗಳು." /></p>
            </div>
            <div className="tiles">{designs.map((d) => <DesignTile d={d} key={d.kind} />)}</div>
          </div>
        </section>

        <section className="wrap band">
          <h2><T en="From sample to your own site" kn="ಮಾದರಿಯಿಂದ ನಿಮ್ಮ ವೆಬ್‌ಸೈಟ್‌ವರೆಗೆ" /></h2>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.en}><h3><T en={s.en} kn={s.kn} /></h3><p><T en={s.textEn} kn={s.textKn} /></p></li>
            ))}
          </ol>
        </section>

        <section id="enquire" className="enquire band">
          <div className="wrap enquire-grid">
            <div>
              <h2><T en="Tell us about your business" kn="ನಿಮ್ಮ ವ್ಯಾಪಾರದ ಬಗ್ಗೆ ತಿಳಿಸಿ" /></h2>
              <p><T en="Don’t see your trade among the samples? Ask anyway. We’ll shape a site around the work you do." kn="ನಿಮ್ಮ ವ್ಯಾಪಾರ ಇಲ್ಲಿ ಇಲ್ಲವೇ? ಆದರೂ ಕೇಳಿ. ನಿಮಗೆ ತಕ್ಕಂತೆ ಮಾಡಿಕೊಡುತ್ತೇವೆ." /></p>
              {!hasWhatsApp && <EnquireButton message="" />}
              {site.phone && <a className="btn ghost" href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}><T en={`Call ${site.phone}`} kn={`ಕರೆ ಮಾಡಿ ${site.phone}`} /></a>}
            </div>
            {hasWhatsApp && <EnquiryForm options={designs.map((d) => `${d.label} (${d.name})`)} />}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
