# MSC Wrapped 2026

Jahresrückblick unter `/wrapped/2026`, Einladung und Streifen auf der Startseite.

| Was ändern | Wo |
| --- | --- |
| Texte in vier Sprachen | `content.ts` |
| Zahlen, Zeiträume, Schalter | `config.ts` |
| Fotos | Datei in `images/` ablegen, in `photos.ts` importieren (quer ab 1600 px, Titelbild unter `cover`) |
| Farben, Größen, Bewegung | `wrapped.css`, alles unter `.w26` |

## Vor dem Veröffentlichen

1. Fotos vom 12. Oberlausitzer Dreieck © L. Schneider, der Nachweis steht im Fußbereich.
2. Speicherschlüssel `msc-wrapped-2026` in der Datenschutzerklärung ergänzen.

## Was von selbst passiert

- Einladung: bis 10. Januar 2027, pro Browser einmal.
- Weihnachtsgruß: bis 6. Januar 2027, danach der zeitlose Schluss.
- Streifen auf der Startseite: bis 31. März 2027.

`enabled: false` in `config.ts` schaltet alles ab.

## 13. Oberlausitzer Dreieck

Die Ankündigung ist der Schluss von Wrapped, nach der Startampel. Texte unter `finale` und `save` in `content.ts`, Bild unter `nextEvent` in `photos.ts`, Enddatum unter `saveTheDateUntil` in `config.ts`.

## Aftermovie

`EventFilm.tsx` nutzt dieselben Dateien wie der Hero der Startseite (`public/media/aftermovie-2026-*`). Der Knopf öffnet den bestehenden Dialog mit dem vollständigen Film.
