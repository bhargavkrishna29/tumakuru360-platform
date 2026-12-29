import type { Metadata } from 'next';
import { ComingSoon } from './components/ComingSoon';
import { Home } from './components/Home';
import { site } from './site';

const soon: Metadata = {
  title: { absolute: 'Tumakuru360 | Something new is coming to Tumakuru' },
  description: 'One place for Tumakuru’s shops, services and landmarks. Own a business? Be one of the first. We build your page, free to start.',
};

export const metadata: Metadata = { ...(!site.launched && soon), alternates: { canonical: '/' } };

export default function Page() {
  return site.launched ? <Home /> : <ComingSoon />;
}
