import Link from 'next/link';
import type { Business } from '../businesses';
import { Photo } from './Photo';
import { T } from './T';

/** A business's own page in miniature. The whole block opens it. */
export function BusinessTile({ b }: { b: Business }) {
  return (
    <Link href={`/${b.category}/${b.slug}/`} className={`tile theme-${b.theme}`}>
      <span className="tile-site">
        <Photo id={b.photo} alt="" sizes="(max-width: 620px) 92vw, (max-width: 1000px) 46vw, 400px" />
        <span className="tile-text">
          <strong><T en={b.name} kn={b.kn} /></strong>
          <span>{b.intro}</span>
          <span className="tile-foot">
            <span className="go"><T en="Open page" kn="ಪುಟ ತೆರೆಯಿರಿ" /> <span aria-hidden="true">→</span></span>
            {b.sample && <small><T en="Sample" kn="ಮಾದರಿ" /></small>}
          </span>
        </span>
      </span>
    </Link>
  );
}
