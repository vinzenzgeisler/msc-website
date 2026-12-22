import type { Locale } from '@/i18n/translations';

const MONTHS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const PITCH = 27.6;
const LEFT = 90;

/** Alle Tage des Jahres 2026 nach Monaten. Die beiden Tage des Oberlausitzer Dreiecks leuchten. */
export function YearDays({ locale, label }: { locale: Locale; label: string }) {
  const month = new Intl.DateTimeFormat(locale === 'cz' ? 'cs' : locale, { month: 'short', timeZone: 'UTC' });
  const days = MONTHS.map((length, row) =>
    Array.from({ length }, (_, day) =>
      row === 8 && (day === 11 || day === 12) ? '' : `M${(LEFT + 5.5 + day * PITCH).toFixed(1)} ${row * 50 + 5}v30`,
    ).join(''),
  ).join('');
  return (
    <svg className="w26-yeardays" viewBox="0 -8 936 616" role="img" aria-label={label} data-reveal>
      {MONTHS.map((_, row) => (
        <text key={row} x="0" y={row * 50 + 31}>
          {month.format(new Date(Date.UTC(2026, row, 15))).replace('.', '').slice(0, 3)}
        </text>
      ))}
      <path d={days} />
      {[11, 12].map((day) => (
        <rect key={day} x={LEFT - 5 + day * PITCH} y={8 * 50 - 6} width="20" height="52" />
      ))}
    </svg>
  );
}
