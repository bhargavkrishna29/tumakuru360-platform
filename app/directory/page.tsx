import type { Metadata } from 'next';
import { businesses } from '../businesses';
import { Footer, Header } from '../components/Chrome';
import { T } from '../components/T';
import { site } from '../site';
import { Finder } from './Finder';

export const metadata: Metadata = {
  title: 'All businesses in Tumakuru',
  description: 'Search restaurants, marriage halls, builders, car rentals, clinics and more in Tumakuru.',
  alternates: { canonical: '/directory/' },
  robots: { index: site.launched && businesses.some((b) => !b.sample), follow: true },
};

export default function Directory() {
  return (
    <>
      <Header />
      <main className="tint band tall">
        <div className="wrap">
          <div className="lead">
            <h1><T en="All businesses" kn="ಎಲ್ಲಾ ವ್ಯಾಪಾರಗಳು" /></h1>
            <p><T en="Search by name or by what you need. Pages marked Sample are made up, to show what a listing looks like." kn="ಹೆಸರು ಅಥವಾ ಬೇಕಾದ ಸೇವೆ ಹುಡುಕಿ. ‘ಮಾದರಿ’ ಎಂದಿರುವ ಪುಟಗಳು ಕಾಲ್ಪನಿಕ." /></p>
          </div>
          <Finder />
        </div>
      </main>
      <Footer />
    </>
  );
}
