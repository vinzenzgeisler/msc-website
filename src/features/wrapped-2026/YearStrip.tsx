const weeks = Array.from({ length: 52 }, (_, week) => `M${week * 25 + 12.5} 0V40`).join('');

/** Das Jahr als eine Zeile aus 52 Wochen. Mit --fill (0 bis 1) füllt sich der gelbe Anteil. */
export function YearStrip({ className = '' }: { className?: string }) {
  return (
    <span className={`w26-strip ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1300 40" preserveAspectRatio="none"><path className="w26-strip__base" d={weeks} /></svg>
      <svg viewBox="0 0 1300 40" preserveAspectRatio="none" className="w26-strip__fill"><path d={weeks} /></svg>
    </span>
  );
}
