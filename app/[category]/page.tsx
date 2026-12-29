import type { Metadata } from 'next';
import Link from '../components/Link';
import { notFound } from 'next/navigation';
import { inCategory } from '../businesses';
import { categories } from '../categories';
import { BusinessTile } from '../components/BusinessTile';
import { ContactOwner, Footer, Header } from '../components/Chrome';
import { HostButton } from '../components/HostForm';
import { T } from '../components/T';
import { site } from '../site';

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return categories.map((c) => ({ category: c.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const c = categories.find((x) => x.slug === category);
  if (!c) return {};
  return {
    title: `${c.label} in Tumakuru`,
    description: `${c.label} in Tumakuru: ${c.line.toLowerCase()}. See prices, timings and contact details.`,
    alternates: { canonical: `/${category}/` },
    // Search engines see this page once it has a real business on it.
    robots: { index: site.launched && inCategory(category).some((b) => !b.sample), follow: true },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const c = categories.find((x) => x.slug === category);
  if (!c) notFound();
  const list = inCategory(category);
  return (
    <>
      <Header />
      <main>
        <section className="tint band">
          <div className="wrap">
            <div className="lead">
              <h1><T en={`${c.label} in Tumakuru`} kn={`ತುಮಕೂರಿನ ${c.kn}`} /></h1>
              <p><T en={`${c.line}. Open a page for prices, timings and contact details.`} kn={`${c.lineKn}. ಬೆಲೆ, ಸಮಯ ಮತ್ತು ಸಂಪರ್ಕಕ್ಕೆ ಪುಟ ತೆರೆಯಿರಿ.`} /></p>
            </div>
            <div className="tiles">
              {list.map((b) => <BusinessTile b={b} key={b.slug} />)}
              <HostButton className="spot" category={c.slug}>
                <strong><T en={`Your ${c.one} here`} kn="ನಿಮ್ಮ ವ್ಯಾಪಾರ ಇಲ್ಲಿ" /></strong>
                <span className="go"><T en="Fill in the form" kn="ಫಾರ್ಮ್ ಭರ್ತಿ ಮಾಡಿ" /> <span aria-hidden="true">→</span></span>
              </HostButton>
            </div>
          </div>
        </section>
        <nav className="wrap band" aria-label="Other categories">
          <h2><T en="Looking for something else?" kn="ಬೇರೆ ಏನಾದರೂ ಬೇಕೇ?" /></h2>
          <div className="chips links">
            {categories.filter((x) => x.slug !== category).map((x) => <Link href={`/${x.slug}/`} key={x.slug}><T en={x.label} kn={x.kn} /></Link>)}
          </div>
        </nav>
        <section className="navy band">
          <div className="wrap sell">
            <div>
              <h2><T en={`Run a ${c.one} in Tumakuru?`} kn="ತುಮಕೂರಿನಲ್ಲಿ ವ್ಯಾಪಾರ ನಡೆಸುತ್ತಿದ್ದೀರಾ?" /></h2>
              <p><T en="We’ll make a page for it here, with your photos, prices and contact details." kn="ನಿಮ್ಮ ಚಿತ್ರ, ಬೆಲೆ ಮತ್ತು ಸಂಪರ್ಕದೊಂದಿಗೆ ಇಲ್ಲಿ ಒಂದು ಪುಟ ಮಾಡಿಕೊಡುತ್ತೇವೆ." /></p>
            </div>
            <ContactOwner category={c.slug} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
