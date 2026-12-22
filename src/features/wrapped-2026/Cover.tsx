import type { ReactNode } from 'react';
import type { WrappedCopy } from './content';
import { coverPhotos } from './photos';
import crest from './images/wappen.webp';

interface CoverProps {
  copy: WrappedCopy;
  /** Bildstreifen öffnen sich nacheinander, die Jahreszahl springt von 2025 auf 2026. */
  animate?: boolean;
  headingId?: string;
  as?: 'h1' | 'h2';
  children?: ReactNode;
}

/** Titelmotiv der Kampagne: vier Bereiche des Vereins, ein Jahr. */
export function Cover({ copy, animate = false, headingId, as: Heading = 'h1', children }: CoverProps) {
  return (
    <div className={`w26-cover${animate ? ' is-animated' : ''}`}>
      <div className="w26-cover__strips" aria-hidden="true">
        {coverPhotos.map((src, index) => (
          <div key={src} style={{ ['--i' as string]: index }}>
            <img src={src} alt="" />
            <span>{copy.cover.strips[index]}</span>
          </div>
        ))}
      </div>
      <div className="w26-cover__copy">
        <div className="w26-cover__lockup">
          <img className="w26-cover__crest" src={crest} alt="" width="252" height="270" />
          <p className="w26-text">{copy.cover.text}</p>
        </div>
        <Heading id={headingId} tabIndex={headingId ? -1 : undefined} className="w26-cover__title">
          <span className="sr-only">{`${copy.cover.title} 2026`}</span>
          <span aria-hidden="true">{copy.cover.title}</span>
          <span aria-hidden="true" className="w26-cover__year">
            202<span className="w26-cover__digit"><i>5</i><i>6</i></span>
          </span>
        </Heading>
        <div className="w26-cover__foot">{children}</div>
      </div>
    </div>
  );
}
