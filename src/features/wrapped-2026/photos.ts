import sprung from './images/motocross-sprung.webp';
import kurve from './images/motocross-kurve.webp';
import gruppe from './images/touristik-gruppe.webp';
import schulung from './images/streckenposten-schulung.webp';
import rennmotorrad from './images/dreieck-rennmotorrad.webp';
import kurveDreieck from './images/dreieck-kurve.webp';
import melkus from './images/dreieck-melkus.webp';
import freude from './images/helfer-freude.webp';
import trabant from './images/dreieck-trabant.webp';
import startreihe from './images/dreieck-startreihe.webp';
import strecke from './images/helfer-strecke.webp';
import paar from './images/helfer-paar.webp';
import abschnitt from './images/helfer-abschnitt.webp';
import simulator from './images/simulator.webp';
import danke from './images/dankesveranstaltung.webp';
import feier from './images/weihnachtsfeier.webp';

export interface WrappedPhoto {
  /** Bild austauschen: Datei in ./images ablegen und oben importieren. null = Platzhalter. */
  src: string | null;
  width: number;
  height: number;
  /** Bildausschnitt (CSS object-position). */
  position?: string;
  /** Was auf dem Platzhalter steht, solange src null ist. */
  wanted?: string;
}

export const photos = {
  motocross: { src: sprung, width: 1385, height: 867, position: '56% 45%' },
  motocrossDays: { src: kurve, width: 1424, height: 841, position: '62% 50%' },
  touring: { src: gruppe, width: 1424, height: 841, position: '60% 60%' },
  /** Titelbild für Einladung und ersten Screen. */
  cover: { src: rennmotorrad, width: 1800, height: 1094 },
  event: { src: kurveDreieck, width: 1920, height: 1167, position: '40% 70%' },
  eventTrabant: { src: trabant, width: 1600, height: 1067, position: '54% 74%' },
  eventCar: { src: melkus, width: 1600, height: 900, position: '60% 60%' },
  training: { src: schulung, width: 1548, height: 772, position: '50% 60%' },
  nextEvent: { src: startreihe, width: 1388, height: 1500, position: '50% 80%' },
  simulator: { src: simulator, width: 900, height: 675, position: '50% 50%' },
  thanks: { src: danke, width: 1500, height: 765, position: '50% 60%' },
  christmas: { src: feier, width: 1600, height: 739, position: '50% 50%' },
  helperTrack: { src: strecke, width: 800, height: 1067, position: '50% 20%' },
  helperPair: { src: paar, width: 800, height: 1067, position: '50% 10%' },
  helperJoy: { src: freude, width: 800, height: 800, position: '50% 30%' },
  helperLead: { src: abschnitt, width: 800, height: 1067, position: '50% 20%' },
} satisfies Record<string, WrappedPhoto>;

export type PhotoKey = keyof typeof photos;
