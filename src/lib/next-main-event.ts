/**
 * Termin des nächsten Oberlausitzer Dreiecks. Er steht auf der Event-Seite über dem Rückblick,
 * solange das Haupt-Event im CMS noch die vergangene Ausgabe ist.
 */
export const nextMainEvent = {
  title: '13. Oberlausitzer Dreieck',
  startDate: '2027-09-11',
  endDate: '2027-09-12',
  location: 'Saalendorf, Jonsdorf und Waltersdorf',
};

/** Der Termin mit Uhrzeit in der Zeitzone der Veranstaltung (Sommerzeit). */
const startOf = (date: string) => new Date(`${date}T00:00:00+02:00`);

export const isNextMainEventAhead = (now: Date) => now < startOf(nextMainEvent.startDate);

/** Volle Tage bis zum ersten Veranstaltungstag, gezählt nach Kalendertagen. */
export function daysUntilNextMainEvent(now: Date) {
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.round((Date.parse(`${nextMainEvent.startDate}T00:00:00Z`) - today) / 86_400_000));
}
