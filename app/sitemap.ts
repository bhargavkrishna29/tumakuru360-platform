import type { MetadataRoute } from 'next';
import { places } from './places';
import { site } from './site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/directory/', ...places.map((p) => `/places/${p.slug}/`)].map((path) => ({ url: site.url + path }));
}
