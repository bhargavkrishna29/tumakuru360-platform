import type { MetadataRoute } from 'next';
import { businesses, inCategory } from './businesses';
import { categories } from './categories';
import { places } from './places';
import { site } from './site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.launched) return [{ url: `${site.url}/` }];
  return [
    '/',
    ...places.map((p) => `/places/${p.slug}/`),
    // Categories and businesses join the sitemap once they are real.
    ...categories.filter((c) => inCategory(c.slug).some((b) => !b.sample)).map((c) => `/${c.slug}/`),
    ...businesses.filter((b) => !b.sample).map((b) => `/${b.category}/${b.slug}/`),
  ].map((path) => ({ url: site.url + path }));
}
