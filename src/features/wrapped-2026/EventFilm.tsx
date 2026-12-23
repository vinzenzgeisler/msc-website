import { ReactNode, useEffect, useRef, useState } from 'react';

const POSTER = '/media/aftermovie-2026-poster.webp';
const SOURCES = {
  mobile: '/media/aftermovie-2026-hero-mobile.mp4',
  desktop: '/media/aftermovie-2026-hero-desktop.mp4',
};

/**
 * Das Aftermovie als Szene: Es beginnt in einem Dreieck und füllt beim Scrollen den Bildschirm.
 * Stumm und in Schleife wie im Hero der Startseite. Der Film lädt erst kurz vor der Szene,
 * bei reduzierter Bewegung oder Datensparmodus bleibt das Standbild.
 */
export function EventFilm({ children }: { children: ReactNode }) {
  const scene = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [source, setSource] = useState<string | null>(null);

  useEffect(() => {
    const element = scene.current;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!element || connection?.saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const load = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSource(window.matchMedia('(max-width: 767px)').matches ? SOURCES.mobile : SOURCES.desktop);
      load.disconnect();
    }, { rootMargin: '120% 0px' });
    load.observe(element);
    return () => load.disconnect();
  }, []);

  useEffect(() => {
    const element = scene.current;
    if (!source || !element) return;
    const play = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.current?.play().catch(() => undefined);
      else video.current?.pause();
    });
    play.observe(element);
    return () => play.disconnect();
  }, [source]);

  return (
    <section ref={scene} className="w26-film" data-scene>
      <div className="w26-film__stage">
        <div className="w26-film__frame" aria-hidden="true">
          <img src={POSTER} alt="" loading="lazy" />
          {source && (
            <video ref={video} src={source} poster={POSTER} muted loop playsInline preload="auto" onLoadedMetadata={(event) => { event.currentTarget.currentTime = 1.5; }} onError={() => setSource(null)} />
          )}
        </div>
        <div className="w26-film__copy">{children}</div>
        <a className="w26-film__credit" href="https://www.instagram.com/atmaxray/" target="_blank" rel="noopener noreferrer">Film @atmaxray</a>
      </div>
    </section>
  );
}
