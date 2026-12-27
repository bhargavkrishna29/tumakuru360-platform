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
        <p>The film on the home page is made from the Devarayanadurga, dosa, Kaidala, silk saree, Kote Anjaneya, wedding mandap, Shivagange and Innova photos below. The film is shared under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>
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
