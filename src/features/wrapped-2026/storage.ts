import { wrappedConfig } from './config';

/** Merkt sich nur, dass die Einladung gesehen wurde. Keine Kennung, keine Übertragung. */
export function hasSeenInvite() {
  try {
    return window.localStorage.getItem(wrappedConfig.storageKey) !== null;
  } catch {
    return seenInMemory;
  }
}

let seenInMemory = false;

export function rememberInvite(outcome: 'opened' | 'later') {
  seenInMemory = true;
  try {
    window.localStorage.setItem(wrappedConfig.storageKey, outcome);
  } catch {
    // Speicher gesperrt: Dann gilt die Entscheidung bis zum Neuladen.
  }
}
