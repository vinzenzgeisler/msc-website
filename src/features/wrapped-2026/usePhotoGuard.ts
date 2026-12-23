import { useEffect } from 'react';

/**
 * Erschwert das Speichern von Fotos und Film per Rechtsklick und Ziehen. Langes Drücken am
 * Handy regelt wrapped.css. Das ist eine Hürde, kein Schutz: Screenshots bleiben möglich.
 * Links, Knöpfe und Text außerhalb der Bilder behalten ihr normales Menü.
 */
export function usePhotoGuard() {
  useEffect(() => {
    const onMenu = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const root = target?.closest?.('.w26');
      if (!root || target?.closest('a, button')) return;
      const { clientX: x, clientY: y } = event;
      const overPhoto = Array.from(root.querySelectorAll('img, video')).some((element) => {
        const box = element.getBoundingClientRect();
        return x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;
      });
      if (overPhoto) event.preventDefault();
    };
    const onDrag = (event: DragEvent) => {
      const target = event.target as Element | null;
      if (target?.matches?.('.w26 img, .w26 video')) event.preventDefault();
    };
    document.addEventListener('contextmenu', onMenu);
    document.addEventListener('dragstart', onDrag);
    return () => {
      document.removeEventListener('contextmenu', onMenu);
      document.removeEventListener('dragstart', onDrag);
    };
  }, []);
}
