import { RefObject, useEffect } from 'react';

const clamp = (value: number) => Math.max(0, Math.min(1, value));

/**
 * Schreibt Scrollfortschritt als CSS-Variablen, ohne React neu zu rendern:
 *   --page  Fortschritt der ganzen Seite, auf dem Wurzelelement
 *   --p     Fortschritt durch eine Szene ([data-scene]), 0 bis 1
 *   --e     Eintritt der Szene in den Bildschirm, 0 bis 1
 * Ohne JavaScript und bei reduzierter Bewegung gelten die Endwerte aus wrapped.css.
 */
export function useScrollScenes(rootRef: RefObject<HTMLElement>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scenes = Array.from(root.querySelectorAll<HTMLElement>('[data-scene]'));
    let frame = 0;

    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const total = document.documentElement.scrollHeight - viewport;
      root.style.setProperty('--page', String(total > 0 ? clamp(window.scrollY / total) : 0));
      if (reduced) return;
      const rects = scenes.map((scene) => scene.getBoundingClientRect());
      scenes.forEach((scene, index) => {
        const rect = rects[index];
        if (rect.bottom < -viewport || rect.top > viewport * 2) return;
        const travel = rect.height - viewport;
        scene.style.setProperty('--p', travel > 40 ? clamp(-rect.top / travel).toFixed(4) : '1');
        scene.style.setProperty('--e', clamp((viewport - rect.top) / viewport).toFixed(4));
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          reveal.unobserve(entry.target);
        }),
      { rootMargin: '0px 0px -12% 0px' },
    );
    if (!reduced) {
      root.classList.add('w26-motion');
      root.querySelectorAll('[data-reveal]').forEach((element) => reveal.observe(element));
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reveal.disconnect();
    };
  }, [rootRef]);
}
