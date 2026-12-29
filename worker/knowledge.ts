import { businesses } from '../app/businesses';
import { categories } from '../app/categories';
import { places } from '../app/places';
import { managed, plans } from '../app/plans';
import { site } from '../app/site';

// Everything the assistant knows. It is built from the same files as the pages, so a change there reaches it too.

const real = businesses.filter((b) => !b.sample);

/** The pages an answer may link to. "form" opens the "List your business" form. */
export const pages: Record<string, { href: string; en: string; kn: string }> = {
  form: { href: '', en: 'List your business', kn: 'ವ್ಯಾಪಾರ ಸೇರಿಸಿ' },
  prices: { href: `${site.home}#prices`, en: 'Prices for businesses', kn: 'ವ್ಯಾಪಾರಿಗಳಿಗೆ ಬೆಲೆ' },
  landmarks: { href: `${site.home}#landmarks`, en: 'All landmarks', kn: 'ಎಲ್ಲಾ ತಾಣಗಳು' },
  directory: { href: '/directory/', en: 'All businesses', kn: 'ಎಲ್ಲಾ ವ್ಯಾಪಾರಗಳು' },
  ...Object.fromEntries(places.map((p) => [p.slug, { href: `/places/${p.slug}/`, en: p.name, kn: p.kn }])),
  ...Object.fromEntries(categories.map((c) => [c.slug, { href: `/${c.slug}/`, en: c.label, kn: c.kn }])),
  ...Object.fromEntries(real.map((b) => [`${b.category}/${b.slug}`, { href: `/${b.category}/${b.slug}/`, en: b.name, kn: b.kn }])),
};

const business = ({ category, slug, name, kn, intro, blocks, hours, address, phone, whatsapp }: (typeof real)[number]) =>
  JSON.stringify({ page: `${category}/${slug}`, name, kn, intro, blocks, hours, address, phone, whatsapp });

export const knowledge = `# Tumakuru360
${site.domain} is a guide to Tumakuru (also spelled Tumkur), a city in Karnataka, India. It lists local businesses and landmarks, and builds pages and websites for local businesses. It is run by ${site.company}, from Tumakuru, with 15 years of experience in IT.
Contact: ${site.email}${site.whatsapp ? `, WhatsApp +${site.whatsapp}` : ''}

# Landmarks
${places.map((p) => `## ${p.name} (${p.kn}), page "${p.slug}"
${p.distance}. ${p.line} ${p.about.join(' ')} Good for: ${p.goodFor.join(', ')}.`).join('\n')}

# Businesses, by category
${categories.map((c) => {
  const listed = real.filter((b) => b.category === c.slug);
  return `## ${c.label} (${c.kn}), page "${c.slug}": ${c.line}
${listed.length ? listed.map(business).join('\n') : 'No real business is listed yet. The page only has made-up samples.'}`;
}).join('\n')}

# For business owners
How to get listed, page "form": fill in the form with the business name, type, your name and phone number. Email is optional. Then send prices, timings and a few photos. We build the page, you approve it, and it goes live.
Prices, page "prices":
${plans.map((p) => `- ${p.en}: ${p.offerEn}. ${p.thenEn} Includes: ${p.items.map((i) => i.en).join('; ')}.`).join('\n')}
Included with both:
${managed.map((m) => `- ${m.en}: ${m.textEn} ${m.moreEn ?? ''}`).join('\n')}`;
