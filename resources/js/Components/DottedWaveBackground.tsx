import * as React from 'react';

const STRAND_COUNT = 26;

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function getStrandRgb(norm: number): [number, number, number] {
  if (norm < 0.45) {
    const k = norm / 0.45;
    return [
      Math.round(lerp(29, 59, k)),
      Math.round(lerp(78, 130, k)),
      Math.round(lerp(216, 246, k)),
    ];
  }
  if (norm < 0.78) {
    const k = (norm - 0.45) / 0.33;
    return [
      Math.round(lerp(59, 147, k)),
      Math.round(lerp(130, 197, k)),
      Math.round(lerp(246, 253, k)),
    ];
  }
  const k = (norm - 0.78) / 0.22;
  return [
    Math.round(lerp(245, 249, k)),
    Math.round(lerp(158, 115, k)),
    Math.round(lerp(11, 22, k)),
  ];
}

const STRANDS = Array.from({ length: STRAND_COUNT }, (_, i) => {
  const norm = i / (STRAND_COUNT - 1); // 0..1
  const s = norm * 2 - 1; // -1..+1
  const [r, g, b] = getStrandRgb(norm);
  const edgeBoost = 1 - Math.abs(s) * 0.25;
  const alpha = (0.18 + edgeBoost * 0.26).toFixed(3);
  return {
    s,
    strokeStyle: `rgba(${r}, ${g}, ${b}, ${alpha})`,
    lineWidth: i % 4 === 0 ? 1.4 : 1.0,
    sTwist: s * 0.36,
    sWave1: s * 2.2,
    sWave2: s * 1.4,
  };
});

export function DottedWaveBackground() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const staticBackground =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 767px)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let isHidden = document.hidden;
    let elapsed = 0;
    let lastNow = performance.now();

    // Cached geometry recalculated only on resize
    let startX = 0;
    let startY = 0;
    let dx = 0;
    let dy = 0;
    let nx = 0;
    let ny = 0;
    let maxSpread = 0;
    let spineWaveAmp = 0;
    let samples = 52;
    let uTable: Float32Array = new Float32Array(samples + 1);
    let spineX: Float32Array = new Float32Array(samples + 1);
    let spineY: Float32Array = new Float32Array(samples + 1);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      // Use DPR = 1 for ultra-fast GPU fill with crisp glowing 1px vector curves
      canvas.width = width;
      canvas.height = height;

      const isMobile = width < 640;
      startX = width * (isMobile ? 1.04 : 0.97);
      startY = -height * 0.08;
      const endX = width * (isMobile ? 0.08 : 0.14);
      const endY = height * 1.12;

      dx = endX - startX;
      dy = endY - startY;
      const spineLen = Math.hypot(dx, dy) || 1;
      nx = -dy / spineLen;
      ny = dx / spineLen;

      maxSpread = Math.min(width, height) * (isMobile ? 0.2 : 0.18);
      spineWaveAmp = Math.min(width, height) * (isMobile ? 0.05 : 0.065);
      samples = isMobile ? 40 : 54;

      uTable = new Float32Array(samples + 1);
      spineX = new Float32Array(samples + 1);
      spineY = new Float32Array(samples + 1);
      for (let k = 0; k <= samples; k++) {
        const u = k / samples;
        uTable[k] = u;
        spineX[k] = startX + dx * u;
        spineY[k] = startY + dy * u;
      }
    };

    const onVisibility = () => {
      isHidden = document.hidden;
      if (!isHidden) {
        lastNow = performance.now();
      }
    };

    resize();

    document.addEventListener('visibilitychange', onVisibility);

    // Precomputed per-frame spine undulation to avoid redundant Math.sin calls
    let spineWaveCache = new Float32Array(samples + 1);

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      if (spineWaveCache.length !== samples + 1) {
        spineWaveCache = new Float32Array(samples + 1);
      }

      const tSpine = t * 0.7;
      const tTwist = t * 0.58;
      const tWave1 = t * 1.5;
      const tWave2 = t * 1.0;
      const ampWave1 = maxSpread * 0.34;
      const ampWave2 = maxSpread * 0.16;

      for (let k = 0; k <= samples; k++) {
        spineWaveCache[k] = Math.sin(uTable[k] * 6.597 - tSpine) * spineWaveAmp;
      }

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let i = 0; i < STRANDS.length; i++) {
        const strand = STRANDS[i];
        const sSpread = strand.s * maxSpread;
        const sTwist = strand.sTwist;
        const sWave1 = strand.sWave1;
        const sWave2 = strand.sWave2;

        ctx.beginPath();
        ctx.strokeStyle = strand.strokeStyle;
        ctx.lineWidth = strand.lineWidth;

        for (let k = 0; k <= samples; k++) {
          const u = uTable[k];
          const braidOffset = Math.sin(u * 8.639 - tTwist + sTwist) * sSpread;
          const waveRipple =
            Math.sin(u * 16.336 - tWave1 + sWave1) * ampWave1 +
            Math.cos(u * 9.739 - tWave2 - sWave2) * ampWave2;

          const perp = spineWaveCache[k] + braidOffset + waveRipple;
          const px = spineX[k] + nx * perp;
          const py = spineY[k] + ny * perp;

          if (k === 0) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
      }
    };

    const handleResize = () => {
      resize();
      if (staticBackground) drawFrame(2.2);
    };
    window.addEventListener('resize', handleResize, { passive: true });

    if (staticBackground) {
      drawFrame(2.2);
    } else {
      const loop = (now: number) => {
        if (!isHidden) {
          // Clamp delta to prevent jumps on tab switch or heavy layout
          const dt = Math.min((now - lastNow) * 0.001, 0.035);
          elapsed += dt;
          drawFrame(elapsed);
        }
        lastNow = now;
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ transform: 'translateZ(0)', willChange: 'transform' }}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full select-none opacity-20 lg:opacity-40"
    />
  );
}
