import { photos, type PhotoId } from '../photos';

/** Local photo with small and large files, so phones download less. */
export function Photo({ id, sizes = '100vw', eager = false, alt, className }: { id: PhotoId; sizes?: string; eager?: boolean; alt?: string; className?: string }) {
  const p = photos[id];
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export has no image optimizer
    <img
      className={className}
      src={`/photos/${id}-${p.widths[p.widths.length - 1]}.webp`}
      srcSet={p.widths.map((w) => `/photos/${id}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      width={p.w}
      height={p.h}
      alt={alt ?? p.alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  );
}
