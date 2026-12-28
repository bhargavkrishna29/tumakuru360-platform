import type { AnchorHTMLAttributes } from 'react';

/**
 * An ordinary link, used instead of next/link on purpose. The browser loads each page fresh, so it opens at the top
 * and Back returns to the same spot. next/link kept the old scroll position on business pages, because their first
 * element is a sticky bar, and its background "$d$category" files can get stuck redirecting on Cloudflare.
 */
export default function Link(props: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return <a {...props} />;
}
