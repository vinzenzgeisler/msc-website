/**
 * MSC Wrapped 2026: Schalter, Zeiten und Zahlen an einer Stelle.
 * Texte liegen in content.ts, Bilder in photos.ts.
 */
export const WRAPPED_PATH = '/wrapped/2026';

export const wrappedConfig = {
  /** Hauptschalter. Auf false ist Wrapped auf der Startseite komplett unsichtbar. */
  enabled: true,

  /** Zeitraum der ganzseitigen Einladung auf der Startseite (Ortszeit). */
  inviteFrom: '2026-12-22T00:00:00',
  inviteUntil: '2027-01-10T23:59:59',

  /** Weihnachtsgruß im Schlusskapitel. Danach erscheint automatisch der zeitlose Schluss. */
  greetingFrom: '2026-12-01T00:00:00',
  greetingUntil: '2027-01-06T23:59:59',

  /** Der dezente Streifen auf der Startseite bleibt länger stehen als die Einladung. */
  teaserUntil: '2027-03-31T23:59:59',

  /** Ankündigung des 13. Oberlausitzer Dreiecks, verschwindet nach der Veranstaltung. */
  saveTheDateUntil: '2027-09-12T23:59:59',

  /** Leere Bildplätze sichtbar machen. Nur für Vorschau und Entwicklung. */
  showPlaceholders: false,

  /** Speicherschlüssel im Browser. Neuer Name = Einladung erscheint für alle erneut. */
  storageKey: 'msc-wrapped-2026',
};

const within = (from: string, until: string, now: Date) =>
  now >= new Date(from) && now <= new Date(until);

export const isInviteSeason = (now = new Date()) =>
  wrappedConfig.enabled && within(wrappedConfig.inviteFrom, wrappedConfig.inviteUntil, now);

export const isTeaserSeason = (now = new Date()) =>
  wrappedConfig.enabled && within(wrappedConfig.inviteFrom, wrappedConfig.teaserUntil, now);

export const isGreetingSeason = (now = new Date()) =>
  within(wrappedConfig.greetingFrom, wrappedConfig.greetingUntil, now);

export const isSaveTheDateSeason = (now = new Date()) => now <= new Date(wrappedConfig.saveTheDateUntil);
