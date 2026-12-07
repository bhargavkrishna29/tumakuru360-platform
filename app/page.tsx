import type { Metadata } from 'next';
import { landingMarkup } from './landing-template';
import './landing.css';

export const metadata: Metadata = {
  title: 'Tumakuru360 | Your City. Everything Connected.',
  description: 'Explore a preview of the Tumakuru360 directory for clinics, restaurants and wedding venues in Tumakuru, Karnataka.',
  icons: { icon: '/favicon.svg' },
};

export default function Home() {
  return <div className="landing-shell" dangerouslySetInnerHTML={{ __html: landingMarkup }} />;
}
