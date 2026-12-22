import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { isTeaserSeason, WRAPPED_PATH } from './config';
import { wrappedCopy } from './content';
import { YearStrip } from './YearStrip';
import crest from './images/wappen.webp';
import './wrapped.css';

/** Dauerhafter, dezenter Zugang auf der Startseite. */
export function WrappedTeaser() {
  const { locale } = useLanguage();
  if (!isTeaserSeason()) return null;
  const copy = wrappedCopy[locale].teaser;
  return (
    <section id="wrapped-teaser" className="w26 w26-teaser" aria-label={copy.title}>
      <Link to={WRAPPED_PATH} className="w26-teaser__link">
        <span className="w26-teaser__copy">
          <img src={crest} alt="" width="252" height="270" />
          <strong>{copy.title}</strong>
          <span>{copy.text}</span>
        </span>
        <YearStrip className="w26-teaser__strip" />
        <span className="w26-teaser__cta">
          {copy.cta}
          <ArrowRight aria-hidden="true" />
        </span>
      </Link>
    </section>
  );
}
