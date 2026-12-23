import { useEffect, useRef } from 'react';

const MONTHS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const QUARTERS = [90, 91, 92, 92];

/** 365 Lichter, eines je Tag. Schmal: zwölf Reihen (Monate), breit: vier Reihen (Quartale). */
export function YearField({ getProgress }: { getProgress: () => number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;

    const glow = document.createElement('canvas');
    glow.width = glow.height = 96;
    const glowContext = glow.getContext('2d');
    if (glowContext) {
      const gradient = glowContext.createRadialGradient(48, 48, 0, 48, 48, 48);
      gradient.addColorStop(0, 'rgba(255, 226, 140, 0.9)');
      gradient.addColorStop(0.25, 'rgba(255, 186, 40, 0.34)');
      gradient.addColorStop(1, 'rgba(255, 170, 30, 0)');
      glowContext.fillStyle = gradient;
      glowContext.fillRect(0, 0, 96, 96);
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (now: number) => {
      const seconds = now / 1000;
      const rows = width < 720 ? MONTHS : QUARTERS;
      const pitch = width / Math.max(...rows);
      const rowHeight = height / rows.length;
      const lineWidth = Math.max(1.5, Math.min(5, pitch * 0.26));
      const lineHeight = rowHeight * 0.44;
      const head = (reduced ? 1 : getProgress()) * 365;

      context.clearRect(0, 0, width, height);
      let day = 0;
      rows.forEach((length, row) => {
        const top = rowHeight * row + rowHeight * 0.36;
        for (let column = 0; column < length; column += 1, day += 1) {
          const x = pitch * (column + 0.5);
          const lit = Math.max(0, Math.min(1, head - day));
          context.fillStyle = lit > 0 ? `rgba(255, 204, 0, ${0.2 + lit * 0.5})` : 'rgba(255, 255, 255, 0.13)';
          context.fillRect(x - lineWidth / 2, top, lineWidth, lineHeight);
          if (lit <= 0) continue;
          const flicker = reduced ? 1 : 0.86 + 0.14 * Math.sin(seconds * 2.1 + day * 1.7);
          const size = Math.min(pitch * 3.4, rowHeight * 0.95) * (0.7 + 0.3 * lit) * flicker;
          context.globalAlpha = lit * flicker;
          context.drawImage(glow, x - size / 2, top - size / 2, size, size);
          context.fillStyle = '#FFF3C4';
          context.fillRect(x - lineWidth / 2, top - lineWidth, lineWidth, lineWidth * 2);
          context.globalAlpha = 1;
        }
      });
      frame = !reduced && visible ? requestAnimationFrame(draw) : 0;
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    resize();
    wake();
    const resizeObserver = new ResizeObserver(() => {
      resize();
      wake();
    });
    resizeObserver.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    visibility.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
    };
  }, [getProgress]);

  return <canvas ref={ref} aria-hidden="true" />;
}
