import type { Metadata } from 'next';
import { Home } from '../components/Home';

// The full home page, to show shop owners before launch. Search engines skip it.
export const metadata: Metadata = { alternates: { canonical: '/' }, robots: { index: false, follow: false } };

export default Home;
