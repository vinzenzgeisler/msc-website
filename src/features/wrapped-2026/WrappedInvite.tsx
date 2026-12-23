import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useConsent } from '@/contexts/ConsentContext';
import { isInviteSeason, WRAPPED_PATH } from './config';
import { wrappedCopy } from './content';
import { Cover } from './Cover';
import { hasSeenInvite, rememberInvite } from './storage';
import { usePhotoGuard } from './usePhotoGuard';
import './wrapped.css';

const CLOSE_MS = 620;

/**
 * Einladung auf der Startseite. Wächst aus dem Logo im Header und zieht sich beim
 * Schließen in den Wrapped-Streifen (#wrapped-teaser) zurück, der dort stehen bleibt.
 */
export function WrappedInvite() {
  const { locale } = useLanguage();
  const { isBannerVisible } = useConsent();
  const navigate = useNavigate();
  usePhotoGuard();
  const copy = wrappedCopy[locale];
  const [state, setState] = useState<'open' | 'closing' | 'closed'>(() =>
    isInviteSeason() && !hasSeenInvite() ? 'open' : 'closed',
  );
  const returnFocus = useRef<HTMLElement | null>(null);
  const timer = useRef(0);

  const later = useCallback(() => {
    rememberInvite('later');
    setState('closing');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    timer.current = window.setTimeout(() => {
      setState('closed');
      returnFocus.current?.focus?.({ preventScroll: true });
    }, reduced ? 0 : CLOSE_MS);
  }, []);

  const open = () => {
    rememberInvite('opened');
    navigate(WRAPPED_PATH);
  };

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (state !== 'open') return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    document.getElementById('w26-invite-title')?.focus({ preventScroll: true });
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') later();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [state, later]);

  if (state === 'closed') return null;

  return (
    <div
      className={`w26 w26-invite is-${state}`}
      role="dialog"
      aria-labelledby="w26-invite-title"
      data-cookie-banner={isBannerVisible || undefined}
    >
      <button type="button" className="w26-invite__close" onClick={later}>
        <span>{copy.cover.later}</span>
        <X aria-hidden="true" />
      </button>
      <Cover copy={copy} animate as="h2" headingId="w26-invite-title">
        <button type="button" className="w26-button" onClick={open}>
          {copy.cover.start}
          <ArrowRight aria-hidden="true" />
        </button>
      </Cover>
    </div>
  );
}
