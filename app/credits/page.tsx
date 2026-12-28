import type { Metadata } from 'next';
import { Footer, Header } from '../components/Chrome';
import { photos } from '../photos';

export const metadata: Metadata = { title: 'Photo credits', alternates: { canonical: '/credits/' } };

export default function Credits() {
  return (
    <>
      <Header />
      <main className="wrap band tall credits">
        <h1>Photo credits</h1>
        <p>These photos come from Wikimedia Commons under the licences shown. We resized them, converted them to WebP and cropped some to fit. We brightened the Kote Anjaneya photo and blurred vehicle number plates. The adapted photos stay under the same licences.</p>
        <p>The animated film on the home page was drawn for Tumakuru360. It is an artist’s view of the city, not a map.</p>
        <p>The laptop and phone picture on the home page shows two of our sample websites and uses the wedding stage and dosa photos below. The picture is shared under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>
        <p>The shop and phone picture on the home page was made for Tumakuru360 using the dosa photo below. The picture is shared under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>
        <ul>
          {Object.entries(photos).map(([id, p]) => (
            <li key={id}><a href={p.page}>{p.title}</a><span>{p.artist}, {p.licenceUrl ? <a href={p.licenceUrl}>{p.licence}</a> : p.licence}</span></li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
