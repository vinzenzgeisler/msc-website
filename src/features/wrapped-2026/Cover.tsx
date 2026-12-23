import type { ReactNode } from 'react';
import type { WrappedCopy } from './content';
import { photos } from './photos';
import crest from './images/wappen.webp';

interface CoverProps {
  copy: WrappedCopy;
  /** Bild und Titel bauen sich auf, die Jahreszahl springt von 2025 auf 2026. */
  animate?: boolean;
  headingId?: string;
  as?: 'h1' | 'h2';
  children?: ReactNode;
}

/** Titelmotiv der Kampagne, wie Slide 1 auf Instagram und Facebook. */
export function Cover({ copy, animate = false, headingId, as: Heading = 'h1', children }: CoverProps) {
  return (
    <div className={`w26-cover${animate ? ' is-animated' : ''}`}>
      <div className="w26-cover__photo" aria-hidden="true">
        <img src={photos.cover.src} alt="" width={photos.cover.width} height={photos.cover.height} />
      </div>
      <img className="w26-cover__crest" src={crest} alt="" width="252" height="270" />
      <div className="w26-cover__copy">
        {/* Eigene Überschrift, damit Suchmaschinen und Screenreader nicht "20256" lesen. */}
        <Heading id={headingId} tabIndex={headingId ? -1 : undefined} className="sr-only">{`${copy.cover.title} 2026`}</Heading>
        <div className="w26-cover__title" aria-hidden="true">
          <span>{copy.cover.title}</span>
          <span className="w26-cover__year">
            202<span className="w26-cover__digit"><i>5</i><i>6</i></span>
          </span>
        </div>
        <p className="w26-cover__line">{copy.cover.line}</p>
        <p className="w26-cover__text">{copy.cover.text}</p>
        <div className="w26-cover__foot">{children}</div>
      </div>
    </div>
  );
}
