import Link from 'next/link';
import type { Design } from '../designs';
import { Photo } from './Photo';
import { T } from './T';

/** A small live-looking version of the sample site. The whole block opens it. */
export function DesignTile({ d }: { d: Design }) {
  return (
    <Link href={`/demo/${d.kind}/`} className={`tile theme-${d.kind}`}>
      <span className="tile-site">
        <span className="tile-bar"><b>{d.name}</b><i>{d.action}</i></span>
        <Photo id={d.photo} alt="" sizes="(max-width: 620px) 92vw, (max-width: 1000px) 46vw, 300px" />
        <span className="tile-head">{d.headline}</span>
      </span>
      <span className="tile-label">
        <strong><T en={d.label} kn={d.labelKn} /></strong>
        <span className="go"><T en="Open the website" kn="ವೆಬ್‌ಸೈಟ್ ತೆರೆಯಿರಿ" /> <span aria-hidden="true">→</span></span>
      </span>
    </Link>
  );
}
