import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { isGreetingSeason, isSaveTheDateSeason, wrappedConfig } from './config';
import { wrappedCopy } from './content';
import { Cover } from './Cover';
import crest from './images/wappen.webp';
import { photos, type PhotoKey } from './photos';
import { ReactionTest } from './ReactionTest';
import { useScrollScenes } from './useScrollScenes';
import { AftermovieButton } from '@/components/event/AftermovieDialog';
import { EventFilm } from './EventFilm';
import { YearDays } from './YearDays';
import { YearField } from './YearField';
import { YearStrip } from './YearStrip';
import { usePhotoGuard } from './usePhotoGuard';
import './wrapped.css';

function Photo({ id, alt, className = '', wantedLabel }: { id: PhotoKey; alt: string; className?: string; wantedLabel: string }) {
  const photo: { src: string | null; width: number; height: number; position?: string; wanted?: string } = photos[id];
  if (!photo.src) {
    if (!wrappedConfig.showPlaceholders) return null;
    return (
      <div className={`w26-placeholder ${className}`}>
        <span>{wantedLabel}</span>
        <strong>{photo.wanted}</strong>
      </div>
    );
  }
  return (
    <img
      src={photo.src}
      alt={alt}
      width={photo.width}
      height={photo.height}
      loading="lazy"
      decoding="async"
      className={className}
      style={{ objectPosition: photo.position }}
    />
  );
}

const CHAPTERS = ['motocross', 'touring', 'event', 'simulator', 'community', 'people', 'next'] as const;
type ChapterKey = (typeof CHAPTERS)[number];

export interface WrappedExperienceProps {
  /** Nur für Vorschauen: Jahreszeit von außen setzen. */
  greeting?: boolean;
}

export function WrappedExperience({ greeting = isGreetingSeason() }: WrappedExperienceProps) {
  usePhotoGuard();
  const { locale } = useLanguage();
  const copy = wrappedCopy[locale];
  const root = useRef<HTMLDivElement>(null);
  const lightsScene = useRef<HTMLElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState<ChapterKey | null>(null);
  useScrollScenes(root);

  // Zeigt oben an, in welchem Kapitel man gerade ist.
  useEffect(() => {
    const sections = Array.from(root.current?.querySelectorAll<HTMLElement>('[data-chapter]') ?? []);
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting);
        if (entry) setCurrent(((entry.target as HTMLElement).dataset.chapter || null) as ChapterKey | null);
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const lightsProgress = useCallback(() => {
    const scene = lightsScene.current;
    if (!scene) return 1;
    const travel = scene.offsetHeight - window.innerHeight;
    if (travel <= 40) return 1;
    return Math.max(0, Math.min(1, -scene.getBoundingClientRect().top / (travel * 0.86)));
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const update = () => {
      if (counter.current) counter.current.textContent = String(Math.round(lightsProgress() * 365));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [lightsProgress]);

  const closing = greeting ? copy.greeting : copy.evergreen;
  const placeholder = copy.ui.placeholder;
  const chapterLabel = (key: ChapterKey) => (
    <p className="w26-chapter"><b>{CHAPTERS.indexOf(key) + 1}</b>{copy.chapters[key].name}</p>
  );

  return (
    <div ref={root} className="w26 w26-experience">
      <header className="w26-bar">
        <Link to="/" className="w26-bar__brand" aria-label={copy.ui.back}>
          <img src={crest} alt="" width="252" height="270" />
          <span>{current ? copy.chapters[current].name : `${copy.cover.title} 2026`}</span>
        </Link>
        <YearStrip className="w26-bar__strip" />
        <Link to="/" className="w26-bar__close" aria-label={copy.ui.back}>
          <X aria-hidden="true" />
        </Link>
      </header>

      <main>
        <section className="w26-opening" data-chapter="">
          <Cover copy={copy}>
            <a href="#w26-intro" className="w26-button">
              {copy.cover.scroll}
              <ArrowDown aria-hidden="true" />
            </a>
          </Cover>
        </section>

        {/* Wie Slide 2: zwei Tage kennt jeder, was war an den anderen 363? */}
        <section id="w26-intro" className="w26-intro" data-chapter="">
          <h2 className="w26-title">
            {copy.intro.title.map((line) => <span key={line} data-reveal>{line}</span>)}
          </h2>
          <YearDays locale={locale} label={copy.intro.chart} />
          <div className="w26-intro__copy">
            <h3 className="w26-intro__question" data-reveal>{copy.intro.question}</h3>
            <p className="w26-text w26-text--big" data-reveal>{copy.intro.text}</p>
          </div>
        </section>

        {/* Überblick: worum es geht, alle Kapitel mit einer Zahl */}
        <section id="w26-overview" className="w26-overview" data-chapter="">
          <div className="w26-overview__head">
            <h2 className="w26-title" data-reveal>{copy.overview.title}</h2>
            <p className="w26-text" data-reveal>{copy.overview.text}</p>
          </div>
          <ol>
            {CHAPTERS.map((key) => (
              <li key={key}>
                <a href={`#w26-${key}`}>
                  <span className="w26-overview__name">{copy.chapters[key].name}</span>
                  <strong>{copy.chapters[key].value}</strong>
                  <span>{copy.chapters[key].label}</span>
                </a>
              </li>
            ))}
          </ol>
          <p className="w26-overview__hint">{copy.overview.hint}</p>
        </section>

        {/* 1. Motocross */}
        <div id="w26-motocross" data-chapter="motocross">
          <section className="w26-burst" data-scene>
            <div className="w26-burst__stage">
              <div className="w26-burst__rows" aria-hidden="true">
                {Array.from({ length: 7 }, (_, row) => (
                  <span key={row}>{Array.from({ length: 5 }, () => copy.chapters.motocross.name).join(' ')}</span>
                ))}
              </div>
              <div className="w26-burst__slit">
                <Photo id="motocross" alt="" wantedLabel={placeholder} />
                <div className="w26-burst__copy">
                  {chapterLabel('motocross')}
                  <h2 className="w26-title">{copy.motocross.title}</h2>
                </div>
              </div>
            </div>
          </section>
          <section className="w26-days">
            <p className="w26-text w26-text--lead" data-reveal>{copy.motocross.text}</p>
            <ol>
              {copy.motocross.days.map((day) => (
                <li key={day.title} data-reveal>
                  <h3>{day.title}</h3>
                  <p>{day.text}</p>
                </li>
              ))}
            </ol>
            <div className="w26-days__care">
              <Photo id="motocrossDays" alt="" wantedLabel={placeholder} />
              <p className="w26-text" data-reveal>{copy.motocross.care}</p>
            </div>
          </section>
        </div>

        {/* 2. Motorradtouristik */}
        <section id="w26-touring" className="w26-touring" data-chapter="touring">
          <div className="w26-touring__head">
            <div>
              {chapterLabel('touring')}
              <h2 className="w26-title">
                {copy.touring.title.map((line) => <span key={line} data-reveal>{line}</span>)}
              </h2>
            </div>
            <p className="w26-text" data-reveal>{copy.touring.text}</p>
          </div>
          <div className="w26-touring__chart" role="img" aria-label={copy.touring.chart} data-reveal>
            <div style={{ flexGrow: 4 }}><span className="w26-run"><i /><i /><i /><i /></span><b>{copy.touring.tourA}</b></div>
            <div style={{ flexGrow: 4 }}><span className="w26-run"><i /><i /><i /><i /></span><b>{copy.touring.tourB}</b></div>
            <div style={{ flexGrow: 8 }}><span className="w26-run w26-run--single">{Array.from({ length: 8 }, (_, day) => <i key={day} />)}</span><b>{copy.touring.day}</b></div>
          </div>
          <figure className="w26-touring__photo" data-scene>
            <Photo id="touring" alt={copy.touring.alt} wantedLabel={placeholder} />
          </figure>
        </section>

        {/* 3. Oberlausitzer Dreieck */}
        <div id="w26-event" className="w26-event" data-chapter="event">
          <EventFilm>
            {chapterLabel('event')}
            <h2 className="w26-title">{copy.event.title}</h2>
            <p className="w26-date">{copy.event.date}</p>
            <AftermovieButton className="w26-button w26-button--film" />
          </EventFilm>
          <section className="w26-event__copy">
            <p className="w26-text w26-text--big">{copy.event.text}</p>
            <dl>
              {copy.event.list.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <div className="w26-event__gallery">
            <Photo id="event" alt={copy.event.alt} wantedLabel={placeholder} />
            <Photo id="eventTrabant" alt={copy.event.altTrabant} wantedLabel={placeholder} />
            <Photo id="eventCar" alt={copy.event.altCar} wantedLabel={placeholder} />
          </div>
          <section className="w26-event__prep">
            <Photo id="training" alt={copy.event.altPrep} wantedLabel={placeholder} />
            <div>
              <h3 className="w26-subtitle">{copy.event.prepTitle}</h3>
              <p className="w26-text">{copy.event.prep}</p>
            </div>
          </section>
        </div>

        {/* 4. Simulator */}
        <section id="w26-simulator" className="w26-simulator" data-chapter="simulator">
          <div>
            {chapterLabel('simulator')}
            <h2 className="w26-subtitle" data-reveal>{copy.simulator.title}</h2>
            <p className="w26-text" data-reveal>{copy.simulator.text}</p>
            <Photo id="simulator" alt={copy.simulator.alt} wantedLabel={placeholder} />
          </div>
          <ReactionTest copy={copy.simulator} locale={locale} />
        </section>

        {/* 5. Online */}
        <div id="w26-community" data-chapter="community">
          <section className="w26-community" data-scene>
            <div className="w26-community__stage">
              <div className="w26-community__copy">
                <div>
                  {chapterLabel('community')}
                  <h2 className="w26-title">{copy.community.title}</h2>
                </div>
                <p className="w26-text">{copy.community.text}</p>
              </div>
              <div className="w26-crowd" role="img" aria-label={copy.community.chart}>
                <span className="w26-crowd__a" />
                <span className="w26-crowd__b" />
              </div>
              <p className="w26-crowd__key"><span>{copy.community.instagram}</span><span>{copy.community.facebook}</span></p>
            </div>
          </section>
          <section className="w26-community__after">
            <p className="w26-text w26-text--big" data-reveal>{copy.community.site}</p>
          </section>
        </div>

        {/* 6. Vereinsleben */}
        <div id="w26-people" data-chapter="people">
          <section className="w26-statement" data-scene>
            {chapterLabel('people')}
            <h2 className="w26-statement__line">{copy.people.title}</h2>
            <p className="w26-text w26-text--big">{copy.people.text}</p>
          </section>
          <div className="w26-helpers">
            {(['helperTrack', 'helperPair', 'helperJoy', 'helperLead'] as const).map((id, index) => (
              <Photo key={id} id={id} alt={copy.people.altHelpers[index]} wantedLabel={placeholder} />
            ))}
          </div>
          <section className="w26-people">
            <div className="w26-people__dates">
              {copy.people.dates.map((date, index) => (
                <div key={date.title}>
                  <Photo
                    id={index === 0 ? 'thanks' : 'christmas'}
                    alt={index === 0 ? copy.people.alt : copy.people.altChristmas}
                    wantedLabel={placeholder}
                  />
                  <h3 className="w26-subtitle">{date.title}</h3>
                  <p className="w26-text">{date.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* 7. Ausblick: gestrichelt heißt geplant */}
        <section id="w26-next" className="w26-next" data-chapter="next">
          <div>
            {chapterLabel('next')}
            <h2 className="w26-title" data-reveal>{copy.next.title}</h2>
            <p className="w26-text" data-reveal>{copy.next.text}</p>
          </div>
          <ul>
            {copy.next.items.map((item) => (
              <li key={item.title} data-maybe={item.maybe || undefined}>
                <small>{item.maybe ? copy.next.maybe : copy.next.planned}</small>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Schluss: aus dem Jahr werden Lichter */}
        <section ref={lightsScene} className="w26-lights" data-chapter="">
          <div className="w26-lights__stage">
            <div className="w26-lights__head">
              <h2 className="w26-title">{copy.lights.title}</h2>
              <p className="w26-lights__count" aria-hidden="true"><span ref={counter}>365</span> {copy.lights.counter}</p>
            </div>
            <div className="w26-lights__field" role="img" aria-label={copy.lights.chart}>
              <YearField getProgress={lightsProgress} />
            </div>
          </div>
        </section>
        <section className="w26-outro" data-chapter="">
          <h2 className="w26-outro__title">{copy.finale.title}</h2>
          <div className="w26-outro__copy">
            <h3 className="w26-subtitle">{closing.title}</h3>
            {closing.paragraphs.map((paragraph) => <p key={paragraph} className="w26-text">{paragraph}</p>)}
            <p className="w26-outro__sign">{copy.outro.sign}</p>
          </div>
        </section>

        {/* Ampel an, Ampel aus, dann der Termin 2027 */}
        {isSaveTheDateSeason() && (
          <section className="w26-tension" data-scene data-chapter="">
            <div className="w26-tension__stage">
              <div className="w26-tension__lamps" aria-hidden="true" data-reveal>
                {Array.from({ length: 5 }, (_, lamp) => <span key={lamp} style={{ ['--i' as string]: lamp }} />)}
              </div>
              <h2 className="w26-tension__title">
                {copy.finale.more.map((line) => <span key={line}>{line}</span>)}
              </h2>
              <p className="w26-tension__ready">{copy.finale.ready}</p>
            </div>
          </section>
        )}
        {isSaveTheDateSeason() && (
          <section className="w26-save" data-chapter="" aria-labelledby="w26-save-title">
            <Photo id="nextEvent" alt={copy.save.alt} wantedLabel={placeholder} />
            <div className="w26-save__copy">
              <h2 id="w26-save-title" className="w26-subtitle">{copy.save.title}</h2>
              <p className="w26-save__date"><strong>{copy.save.days}</strong> <span>{copy.save.month}</span></p>
              <p className="w26-text">{copy.save.text}</p>
              <Link to="/event" className="w26-button">
                {copy.save.cta}
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </section>
        )}

        <section className="w26-end" data-chapter="">
          <div className="w26-outro__end">
            <img src={crest} alt="" width="252" height="270" loading="lazy" />
            <p className="w26-outro__last">{copy.outro.last}</p>
          </div>
          <div className="w26-outro__actions">
            <Link to="/club/membership" className="w26-button">
              {copy.outro.join}
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link to="/" className="w26-button w26-button--quiet">{copy.outro.home}</Link>
            <button
              type="button"
              className="w26-button w26-button--quiet"
              onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
            >
              {copy.outro.again}
            </button>
          </div>
          <nav className="w26-outro__legal">
            <Link to="/imprint">{copy.outro.imprint}</Link>
            <Link to="/privacy">{copy.outro.privacy}</Link>
            <span>{copy.outro.photos}</span>
          </nav>
        </section>
      </main>
    </div>
  );
}
