import * as React from 'react';

interface WaveStrand {
  yRatio: number;
  amplitude: number;
  amplitude2: number;
  frequency: number;
  frequency2: number;
  speed: number;
  phaseOffset: number;
  dotSpacing: number;
  dotRadius: number;
  color: string;
  alpha: number;
  lineAlpha: number;
}

const WAVE_RIBBONS: WaveStrand[] = [
  // Upper cyan-sky wave ribbon (4 braided dotted strands)
  { yRatio: 0.17, amplitude: 28, amplitude2: 12, frequency: 0.0032, frequency2: 0.0071, speed: 0.55, phaseOffset: 0.0, dotSpacing: 14, dotRadius: 1.55, color: '56, 189, 248', alpha: 0.44, lineAlpha: 0.14 },
  { yRatio: 0.195, amplitude: 34, amplitude2: 14, frequency: 0.0030, frequency2: 0.0066, speed: 0.50, phaseOffset: 0.65, dotSpacing: 15, dotRadius: 1.45, color: '34, 211, 238', alpha: 0.38, lineAlpha: 0.11 },
  { yRatio: 0.22, amplitude: 26, amplitude2: 11, frequency: 0.0034, frequency2: 0.0062, speed: 0.46, phaseOffset: 1.3, dotSpacing: 16, dotRadius: 1.35, color: '96, 165, 250', alpha: 0.32, lineAlpha: 0.10 },
  { yRatio: 0.245, amplitude: 22, amplitude2: 10, frequency: 0.0029, frequency2: 0.0058, speed: 0.42, phaseOffset: 1.95, dotSpacing: 18, dotRadius: 1.2, color: '129, 140, 248', alpha: 0.26, lineAlpha: 0.08 },

  // Center signature wave ribbon (5 braided dotted strands with subtle AX orange accent)
  { yRatio: 0.48, amplitude: 36, amplitude2: 16, frequency: 0.0028, frequency2: 0.0064, speed: 0.52, phaseOffset: 0.4, dotSpacing: 14, dotRadius: 1.65, color: '56, 189, 248', alpha: 0.46, lineAlpha: 0.15 },
  { yRatio: 0.505, amplitude: 42, amplitude2: 18, frequency: 0.0026, frequency2: 0.0059, speed: 0.48, phaseOffset: 1.05, dotSpacing: 15, dotRadius: 1.55, color: '99, 102, 241', alpha: 0.40, lineAlpha: 0.12 },
  { yRatio: 0.53, amplitude: 38, amplitude2: 15, frequency: 0.0031, frequency2: 0.0068, speed: 0.58, phaseOffset: 1.75, dotSpacing: 16, dotRadius: 1.6, color: '249, 115, 22', alpha: 0.38, lineAlpha: 0.11 },
  { yRatio: 0.555, amplitude: 30, amplitude2: 13, frequency: 0.0027, frequency2: 0.0061, speed: 0.44, phaseOffset: 2.35, dotSpacing: 16, dotRadius: 1.4, color: '34, 211, 238', alpha: 0.34, lineAlpha: 0.10 },
  { yRatio: 0.58, amplitude: 24, amplitude2: 11, frequency: 0.0033, frequency2: 0.0055, speed: 0.40, phaseOffset: 2.95, dotSpacing: 18, dotRadius: 1.25, color: '56, 189, 248', alpha: 0.28, lineAlpha: 0.08 },

  // Lower horizon wave ribbon (4 braided dotted strands)
  { yRatio: 0.80, amplitude: 32, amplitude2: 14, frequency: 0.0030, frequency2: 0.0065, speed: 0.49, phaseOffset: 1.1, dotSpacing: 14, dotRadius: 1.6, color: '34, 211, 238', alpha: 0.44, lineAlpha: 0.14 },
  { yRatio: 0.825, amplitude: 38, amplitude2: 16, frequency: 0.0027, frequency2: 0.0060, speed: 0.45, phaseOffset: 1.8, dotSpacing: 15, dotRadius: 1.5, color: '56, 189, 248', alpha: 0.38, lineAlpha: 0.12 },
  { yRatio: 0.85, amplitude: 28, amplitude2: 12, frequency: 0.0033, frequency2: 0.0058, speed: 0.54, phaseOffset: 2.5, dotSpacing: 16, dotRadius: 1.4, color: '249, 115, 22', alpha: 0.34, lineAlpha: 0.10 },
  { yRatio: 0.875, amplitude: 22, amplitude2: 10, frequency: 0.0029, frequency2: 0.0053, speed: 0.41, phaseOffset: 3.1, dotSpacing: 18, dotRadius: 1.25, color: '96, 165, 250', alpha: 0.28, lineAlpha: 0.08 },
];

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
      const ampScale = isMobile ? 0.62 : 1;
      const spacingScale = isMobile ? 1.15 : 1;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < WAVE_RIBBONS.length; i++) {
        const strand = WAVE_RIBBONS[i];
        const step = Math.round(strand.dotSpacing * spacingScale);
        const phase = t * strand.speed + strand.phaseOffset;
        const scrollShift = (scrollY * (0.045 + (i % 3) * 0.015)) % 180;
        const baseY = strand.yRatio * height + Math.sin(t * 0.35 + strand.phaseOffset) * (isMobile ? 8 : 14);
        const amp1 = strand.amplitude * ampScale;
        const amp2 = strand.amplitude2 * ampScale;

        // Subtle dashed/dotted wave guide stroke
        ctx.beginPath();
        ctx.setLineDash([2, step - 2]);
        ctx.lineDashOffset = -(t * 24 * strand.speed);
        ctx.strokeStyle = `rgba(${strand.color}, ${strand.lineAlpha})`;
        ctx.lineWidth = 1;

        for (let x = -step; x <= width + step; x += step) {
          const y =
            baseY +
            Math.sin((x + scrollShift) * strand.frequency + phase) * amp1 +
            Math.cos((x - scrollShift * 0.6) * strand.frequency2 - phase * 0.72) * amp2;
          if (x === -step) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();

        // Crisp glowing wave dots moving smoothly along the path
        ctx.setLineDash([]);
        const driftOffset = (t * 20 * strand.speed) % step;
        for (let x = -step + driftOffset; x <= width + step; x += step) {
          const wave1 = Math.sin((x + scrollShift) * strand.frequency + phase);
          const wave2 = Math.cos((x - scrollShift * 0.6) * strand.frequency2 - phase * 0.72);
          const y = baseY + wave1 * amp1 + wave2 * amp2;

          // Crest emphasis: dots glow slightly brighter & larger at wave peaks
          const crest = (wave1 + 1) * 0.5;
          const r = strand.dotRadius * (0.78 + crest * 0.42);
          const a = strand.alpha * (0.58 + crest * 0.52);

          ctx.fillStyle = `rgba(${strand.color}, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    if (prefersReducedMotion) {
      drawFrame(1200);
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
      className="pointer-events-none fixed inset-0 z-[25] h-full w-full select-none"
    />
  );
}
