import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Tumakuru360 — Your city. Everything connected.', description: 'A preview of the local business discovery platform for Tumakuru.', robots: { index: false, follow: false }, icons: { icon: '/favicon.svg' } };
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html>; }
