import * as React from 'react';

const STRAND_COUNT = 38;

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function getStrandRgb(norm: number): [number, number, number] {
  // Smooth ribbon color gradient across strands:
  // indigo -> royal blue -> sky blue -> cyan -> subtle AX orange edge
  if (norm < 0.35) {
    const k = norm / 0.35;
    return [
      Math.round(lerp(99, 56, k)),
      Math.round(lerp(102, 189, k)),
      Math.round(lerp(241, 248, k)),
    ];
  }
  if (norm < 0.78) {
    const k = (norm - 0.35) / 0.43;
    return [
      Math.round(lerp(56, 34, k)),
      Math.round(lerp(189, 211, k)),
      Math.round(lerp(248, 238, k)),
    ];
  }
  const k = (norm - 0.78) / 0.22;
  return [
    Math.round(lerp(34, 249, k)),
    Math.round(lerp(211, 115, k)),
    Math.round(lerp(238, 22, k)),
  ];
}

const STRANDS = Array.from({ length: STRAND_COUNT }, (_, i) => {
  const norm = i / (STRAND_COUNT - 1); // 0..1
  const s = norm * 2 - 1; // -1..+1
  const [r, g, b] = getStrandRgb(norm);
  // Subtle emphasis on edge & core strands for crisp mesh definition
  const edgeBoost = 1 - Math.abs(s) * 0.28;
  return {
    norm,
    s,
    rgb: `${r}, ${g}, ${b}`,
    baseAlpha: (0.17 + edgeBoost * 0.24),
    lineWidth: i % 5 === 0 ? 1.35 : 0.95,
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

      ctx.clearRect(0, 0, width, height);

      // Diagonal spine from Top-Right down to Bottom-Left
      // Leaves Top-Left completely clean & free of waves
      const startX = width * (isMobile ? 1.04 : 0.97);
      const startY = -height * 0.08;
      const endX = width * (isMobile ? 0.08 : 0.14);
      const endY = height * 1.12;

      const dx = endX - startX;
      const dy = endY - startY;
      const spineLen = Math.hypot(dx, dy) || 1;
      // Unit normal perpendicular to the diagonal spine
      const nx = -dy / spineLen;
      const ny = dx / spineLen;

      const maxSpread = Math.min(width, height) * (isMobile ? 0.2 : 0.18);
      const spineWaveAmp = Math.min(width, height) * (isMobile ? 0.05 : 0.065);
      const samples = isMobile ? 68 : 96;
      const scrollPhase = scrollY * 0.0014;

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let i = 0; i < STRANDS.length; i++) {
        const strand = STRANDS[i];
        const s = strand.s;

        // 3D depth shading based on strand phase so overlapping crossings feel interlocked
        const depthFactor = 0.65 + 0.35 * Math.cos(t * 0.7 + s * Math.PI);
        const alpha = strand.baseAlpha * depthFactor;

        ctx.beginPath();
        ctx.strokeStyle = `rgba(${strand.rgb}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = strand.lineWidth;

        for (let k = 0; k <= samples; k++) {
          const u = k / samples; // 0 (top-right) -> 1 (bottom-left)

          // Flowing S-curve of the entire diagonal spine
          const spineUndulation =
            Math.sin(u * Math.PI * 2.1 - t * 0.72 + scrollPhase) * spineWaveAmp;

          // Interlocking 3D ribbon twist: strands converge, weave across each other, and fan out
          const twistAngle = u * Math.PI * 2.75 - t * 0.62 + scrollPhase * 0.8 + s * 0.35;
          const braidOffset = Math.sin(twistAngle) * s * maxSpread;

          // Traveling wave ripples along every strand so the mesh flows like real waves
          const waveRipple =
            Math.sin(u * Math.PI * 5.2 - t * 1.55 + s * 2.25 + scrollPhase) * (maxSpread * 0.34) +
            Math.cos(u * Math.PI * 3.1 - t * 1.05 - s * 1.45) * (maxSpread * 0.16);

          const perp = spineUndulation + braidOffset + waveRipple;

          const px = startX + dx * u + nx * perp;
          const py = startY + dy * u + ny * perp;

          if (k === 0) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
      }
    };

    if (prefersReducedMotion) {
      drawFrame(2200);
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
