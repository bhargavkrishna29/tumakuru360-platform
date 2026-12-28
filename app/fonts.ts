import { Anek_Kannada, Archivo, Baloo_Tamma_2, Figtree, Gloock, Lexend, Marcellus, Rozha_One, Tenor_Sans } from 'next/font/google';

// One family for English and Kannada, so both scripts match across the site.
// Only the Latin letters are preloaded. The Kannada file is large and would slow the first screen on 3G.
export const anek = Anek_Kannada({ subsets: ['latin'], axes: ['wdth'], variable: '--font-anek', display: 'swap' });

// Sample sites each have their own lettering. Not preloaded: the browser fetches only what a page uses.
const baloo = Baloo_Tamma_2({ subsets: ['latin'], variable: '--font-restaurant', preload: false });
const marcellus = Marcellus({ subsets: ['latin'], weight: '400', variable: '--font-hall', preload: false });
const figtree = Figtree({ subsets: ['latin'], variable: '--font-clinic', preload: false });
const rozha = Rozha_One({ subsets: ['latin'], weight: '400', variable: '--font-silks', preload: false });
const gloock = Gloock({ subsets: ['latin'], weight: '400', variable: '--font-homestay', preload: false });
const lexend = Lexend({ subsets: ['latin'], variable: '--font-coaching', preload: false });
const archivo = Archivo({ subsets: ['latin'], variable: '--font-properties', preload: false });
const tenor = Tenor_Sans({ subsets: ['latin'], weight: '400', variable: '--font-salon', preload: false });

export const fontVars = [anek, baloo, marcellus, figtree, rozha, gloock, lexend, archivo, tenor].map((f) => f.variable).join(' ');
