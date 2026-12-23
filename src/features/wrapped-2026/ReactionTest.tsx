import { useEffect, useRef, useState } from 'react';
import type { WrappedCopy } from './content';

type Phase = 'idle' | 'arming' | 'go' | 'done' | 'early';

/** Kleiner Reaktionstest zum Simulator-Kapitel. Speichert nichts. */
export function ReactionTest({ copy, locale }: { copy: WrappedCopy['simulator']; locale: string }) {
  const [phase, setPhase] = useState<Phase>('idle');
  const [lights, setLights] = useState(0);
  const [result, setResult] = useState(0);
  const timers = useRef<number[]>([]);
  const goAt = useRef(0);
  const handledByPointer = useRef(false);

  const clear = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };
  useEffect(() => clear, []);

  const press = () => {
    if (phase === 'arming') {
      clear();
      setLights(0);
      setPhase('early');
      return;
    }
    if (phase === 'go') {
      setResult((performance.now() - goAt.current) / 1000);
      setPhase('done');
      return;
    }
    setPhase('arming');
    setLights(0);
    for (let light = 1; light <= 5; light += 1) {
      timers.current.push(window.setTimeout(() => setLights(light), light * 600));
    }
    timers.current.push(
      window.setTimeout(() => {
        setLights(0);
        goAt.current = performance.now();
        setPhase('go');
      }, 3000 + 700 + Math.random() * 2000),
    );
  };

  const seconds = new Intl.NumberFormat(locale === 'cz' ? 'cs' : locale, {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  }).format(result);
  const label = { idle: copy.gameStart, arming: copy.gameWait, go: copy.gameGo, done: copy.gameAgain, early: copy.gameAgain }[phase];
  const message = phase === 'early' ? copy.gameEarly : phase === 'done' ? copy.gameResult.replace('{s}', seconds) : copy.gameIntro;

  return (
    <div className="w26-game">
      <div className="w26-game__lights" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((light) => (
          <span key={light} className={light <= lights ? 'is-on' : ''} />
        ))}
      </div>
      <p aria-live="polite">{message}</p>
      <button
        type="button"
        className="w26-button"
        onPointerDown={() => {
          // Die Reaktion zählt ab dem Drücken, nicht erst ab dem Loslassen.
          if (phase !== 'arming' && phase !== 'go') return;
          handledByPointer.current = true;
          press();
        }}
        onClick={() => {
          if (handledByPointer.current) {
            handledByPointer.current = false;
            return;
          }
          press();
        }}
      >
        {label}
      </button>
    </div>
  );
}
