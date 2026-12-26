import type { Metadata } from 'next';
import { Footer, Header } from '../components/Chrome';
import { T } from '../components/T';
import { Catalogue } from './Catalogue';

export const metadata: Metadata = {
  title: 'Website designs',
  description: 'Sample websites for restaurants, clinics, marriage halls, shops, homestays and more in Tumakuru.',
  alternates: { canonical: '/directory/' },
};

export default function Directory() {
  return (
    <>
      <Header />
      <main className="designs band tall">
        <div className="wrap">
          <div className="lead">
            <h1><T en="Website designs" kn="ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸಗಳು" /></h1>
            <p><T en="Open any sample and use it like a customer would. The businesses are made up." kn="ಯಾವುದೇ ಮಾದರಿ ತೆರೆದು ಗ್ರಾಹಕರಂತೆ ಬಳಸಿ ನೋಡಿ. ಇವು ಕಾಲ್ಪನಿಕ ವ್ಯಾಪಾರಗಳು." /></p>
          </div>
          <Catalogue />
        </div>
      </main>
      <Footer />
    </>
  );
}
