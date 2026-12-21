import * as React from 'react';

interface DiagonalStrand {
  offsetRatio: number; // -0.55 to +0.55 across rotated diagonal height
  amplitude: number;
  amplitude2: number;
  frequency: number;
  frequency2: number;
  speed: number;
  phaseOffset: number;
  lineWidth: number;
  colorStart: string;
  colorMid: string;
  colorEnd: string;
  alpha: number;
}

const TOTAL_STRANDS = 32;

const PALETTES: Array<[string, string, string]> = [
  ['56, 189, 248', '34, 211, 238', '99, 102, 241'],   // sky -> cyan -> indigo
  ['37, 99, 235', '56, 189, 248', '34, 211, 238'],    // blue -> sky -> cyan
  ['99, 102, 241', '56, 189, 248', '249, 115, 22'],   // indigo -> sky -> orange accent
  ['34, 211, 238', '96, 165, 250', '129, 140, 248'],  // cyan -> light blue -> violet-indigo
];

const DIAGONAL_STRANDS: DiagonalStrand[] = Array.from({ length: TOTAL_STRANDS }, (_, i) => {
  const progress = i / (TOTAL_STRANDS - 1); // 0..1
  // Cluster lightly into flowing bands while covering the entire diagonal canvas
  const bandPull = Math.sin(progress * Math.PI * 5) * 0.018;
  const offsetRatio = (progress - 0.5) * 1.12 + bandPull;
  const palette = PALETTES[i % PALETTES.length];
  const isAccent = i % 7 === 3;
  const isPrimary = i % 3 === 0;

  return {
    offsetRatio,
    amplitude: 22 + (i % 5) * 9,
    amplitude2: 9 + (i % 4) * 4.5,
    frequency: 0.0024 + (i % 6) * 0.00028,
    frequency2: 0.0052 + (i % 5) * 0.00045,
    speed: 0.36 + (i % 5) * 0.065,
    phaseOffset: i * 0.42,
    lineWidth: isAccent ? 1.55 : isPrimary ? 1.3 : 0.95,
    colorStart: isAccent ? '249, 115, 22' : palette[0],
    colorMid: palette[1],
    colorEnd: palette[2],
    alpha: isAccent ? 0.36 : isPrimary ? 0.32 : 0.2,
  };
});

export function DottedWaveBackground() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let scrollY = window.scrollY || 0;
    let isHidden = document.hidden;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onScroll = () => {
      scrollY = window.scrollY || 0;
    };

    const onVisibility = () => {
      isHidden = document.hidden;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.001;
      const isMobile = width < 640;
      const span = Math.hypot(width, height) * 1.28;
      const halfSpan = span * 0.5;
      const step = isMobile ? 22 : 18;
      const ampScale = isMobile ? 0.68 : 1;

      ctx.clearRect(0, 0, width, height);
      ctx.save();
      // Rotate diagonally (bottom-left to top-right sweep across full viewport)
      ctx.translate(width * 0.5, height * 0.5);
      ctx.rotate(-0.46); // ~ -26.4 degrees

      for (let i = 0; i < DIAGONAL_STRANDS.length; i++) {
        const s = DIAGONAL_STRANDS[i];
        const baseY =
          s.offsetRatio * span +
          Math.sin(t * 0.32 + s.phaseOffset) * (isMobile ? 10 : 18);
        const phase = t * s.speed + s.phaseOffset;
        const scrollShift = scrollY * (0.12 + (i % 4) * 0.025);
        const amp1 = s.amplitude * ampScale;
        const amp2 = s.amplitude2 * ampScale;

        const grad = ctx.createLinearGradient(-halfSpan, baseY, halfSpan, baseY);
        grad.addColorStop(0, `rgba(${s.colorStart}, ${(s.alpha * 0.35).toFixed(3)})`);
        grad.addColorStop(0.28, `rgba(${s.colorStart}, ${s.alpha.toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(${s.colorMid}, ${(s.alpha * 1.15).toFixed(3)})`);
        grad.addColorStop(0.82, `rgba(${s.colorEnd}, ${s.alpha.toFixed(3)})`);
        grad.addColorStop(1, `rgba(${s.colorEnd}, ${(s.alpha * 0.3).toFixed(3)})`);

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = s.lineWidth;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        for (let x = -halfSpan; x <= halfSpan; x += step) {
          const y =
            baseY +
            Math.sin((x + scrollShift) * s.frequency + phase) * amp1 +
            Math.cos((x - scrollShift * 0.55) * s.frequency2 - phase * 0.68) * amp2;

          if (x === -halfSpan) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      ctx.restore();
    };

    if (prefersReducedMotion) {
      drawFrame(1800);
    } else {
      const loop = (now: number) => {
        if (!isHidden) {
          drawFrame(now);
        }
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full select-none"
    />
  );
}
