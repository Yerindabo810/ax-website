import * as React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface CubeSpec {
  id: string;
  size: number;
  x: string;
  y: string;
  spinClass: string;
  floatClass: string;
  accent: 'cyan' | 'orange' | 'prism' | 'emerald';
  delay?: string;
  opacity?: number;
}

const CUBES: CubeSpec[] = [
  {
    id: 'main-prism',
    size: 122,
    x: '52%',
    y: '34%',
    spinClass: 'ax-cube-spin-1',
    floatClass: 'ax-float-slow',
    accent: 'prism',
  },
  {
    id: 'cyan-mid',
    size: 92,
    x: '26%',
    y: '54%',
    spinClass: 'ax-cube-spin-2',
    floatClass: 'ax-float-reverse',
    accent: 'cyan',
    delay: '-3s',
  },
  {
    id: 'orange-top',
    size: 74,
    x: '76%',
    y: '14%',
    spinClass: 'ax-cube-spin-3',
    floatClass: 'ax-float-slow',
    accent: 'orange',
    delay: '-6s',
  },
  {
    id: 'top-left-mid',
    size: 68,
    x: '24%',
    y: '14%',
    spinClass: 'ax-cube-spin-4',
    floatClass: 'ax-float-reverse',
    accent: 'cyan',
    delay: '-2s',
  },
  {
    id: 'emerald-low',
    size: 62,
    x: '74%',
    y: '72%',
    spinClass: 'ax-cube-spin-2',
    floatClass: 'ax-float-slow',
    accent: 'emerald',
    delay: '-4s',
  },
  {
    id: 'mini-1',
    size: 36,
    x: '86%',
    y: '42%',
    spinClass: 'ax-cube-spin-fast',
    floatClass: 'ax-float-reverse',
    accent: 'prism',
    delay: '-1.5s',
  },
  {
    id: 'mini-2',
    size: 30,
    x: '48%',
    y: '10%',
    spinClass: 'ax-cube-spin-fast-rev',
    floatClass: 'ax-float-slow',
    accent: 'orange',
    delay: '-5s',
  },
  {
    id: 'mini-3',
    size: 40,
    x: '14%',
    y: '78%',
    spinClass: 'ax-cube-spin-3',
    floatClass: 'ax-float-slow',
    accent: 'prism',
    delay: '-7s',
  },
];

const ACCENT_STYLES: Record<
  CubeSpec['accent'],
  { bg: string; border: string; glow: string; core: string }
> = {
  prism: {
    bg: 'linear-gradient(135deg, rgba(56,189,248,0.22) 0%, rgba(168,85,247,0.12) 45%, rgba(249,115,22,0.18) 100%)',
    border: 'rgba(186, 230, 253, 0.55)',
    glow: 'inset 0 0 24px rgba(56,189,248,0.25), 0 0 18px rgba(56,189,248,0.18)',
    core: 'radial-gradient(circle, rgba(125,211,252,0.55) 0%, rgba(249,115,22,0.2) 55%, transparent 75%)',
  },
  cyan: {
    bg: 'linear-gradient(145deg, rgba(56,189,248,0.26) 0%, rgba(15,23,42,0.45) 55%, rgba(37,99,235,0.24) 100%)',
    border: 'rgba(125, 211, 252, 0.55)',
    glow: 'inset 0 0 22px rgba(56,189,248,0.28), 0 0 16px rgba(37,99,235,0.22)',
    core: 'radial-gradient(circle, rgba(56,189,248,0.5) 0%, transparent 70%)',
  },
  orange: {
    bg: 'linear-gradient(135deg, rgba(249,115,22,0.26) 0%, rgba(15,23,42,0.42) 55%, rgba(56,189,248,0.18) 100%)',
    border: 'rgba(253, 186, 116, 0.58)',
    glow: 'inset 0 0 20px rgba(249,115,22,0.28), 0 0 16px rgba(249,115,22,0.2)',
    core: 'radial-gradient(circle, rgba(251,146,60,0.5) 0%, transparent 70%)',
  },
  emerald: {
    bg: 'linear-gradient(135deg, rgba(52,211,153,0.24) 0%, rgba(15,23,42,0.45) 55%, rgba(56,189,248,0.22) 100%)',
    border: 'rgba(110, 231, 183, 0.52)',
    glow: 'inset 0 0 20px rgba(52,211,153,0.25), 0 0 16px rgba(52,211,153,0.18)',
    core: 'radial-gradient(circle, rgba(52,211,153,0.48) 0%, transparent 70%)',
  },
};

function GlassCube3D({ spec }: { spec: CubeSpec }) {
  const half = spec.size / 2;
  const palette = ACCENT_STYLES[spec.accent];

  const faceBase: React.CSSProperties = {
    position: 'absolute',
    width: spec.size,
    height: spec.size,
    background: palette.bg,
    border: `1px solid ${palette.border}`,
    boxShadow: palette.glow,
    backdropFilter: 'blur(3px)',
    backfaceVisibility: 'visible',
    borderRadius: Math.max(4, Math.round(spec.size * 0.06)),
  };

  return (
    <div
      style={{
        position: 'absolute',
        left: spec.x,
        top: spec.y,
        width: spec.size,
        height: spec.size,
        marginLeft: -half,
        marginTop: -half,
        transformStyle: 'preserve-3d',
      }}
      className={spec.floatClass}
    >
      {/* Inner luminous core */}
      <div
        style={{
          position: 'absolute',
          inset: '18%',
          borderRadius: '50%',
          background: palette.core,
          filter: 'blur(10px)',
          pointerEvents: 'none',
        }}
      />

      {/* 360-Degree Infinitely Rotating 3D Cube */}
      <div
        className={spec.spinClass}
        style={{
          position: 'relative',
          width: spec.size,
          height: spec.size,
          transformStyle: 'preserve-3d',
          animationDelay: spec.delay || '0s',
        }}
      >
        <div style={{ ...faceBase, transform: `translateZ(${half}px)` }} />
        <div style={{ ...faceBase, transform: `rotateY(180deg) translateZ(${half}px)` }} />
        <div style={{ ...faceBase, transform: `rotateY(90deg) translateZ(${half}px)` }} />
        <div style={{ ...faceBase, transform: `rotateY(-90deg) translateZ(${half}px)` }} />
        <div style={{ ...faceBase, transform: `rotateX(90deg) translateZ(${half}px)` }} />
        <div style={{ ...faceBase, transform: `rotateX(-90deg) translateZ(${half}px)` }} />
      </div>
    </div>
  );
}

export function HeroCubes3D() {
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [9, -9]), {
    stiffness: 120,
    damping: 20,
  });
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-11, 11]), {
    stiffness: 120,
    damping: 20,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-hidden="true"
      className="relative w-full h-[360px] sm:h-[440px] lg:h-[520px] select-none"
      style={{ perspective: '1200px' }}
    >
      {/* Ambient volumetric backglows */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-sky-500/25 blur-[95px]" />
      <div className="pointer-events-none absolute top-[35%] right-[12%] h-52 w-52 rounded-full bg-orange-500/20 blur-[85px]" />
      <div className="pointer-events-none absolute bottom-[14%] left-[18%] h-48 w-48 rounded-full bg-emerald-400/15 blur-[80px]" />

      {/* Interactive tilted 3D scene */}
      <motion.div
        style={{
          rotateX: tiltX,
          rotateY: tiltY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full h-full"
      >
        {/* Layered Rotating Isometric Glass Platform Stack */}
        <div
          className="pointer-events-none absolute left-1/2 top-[68%] -translate-x-1/2 -translate-y-1/2"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {[0, 1, 2, 3].map((layer) => (
            <div
              key={layer}
              className="ax-plate-spin"
              style={{
                position: 'absolute',
                width: 210 - layer * 18,
                height: 210 - layer * 18,
                left: -(210 - layer * 18) / 2,
                top: -(210 - layer * 18) / 2 - layer * 18,
                borderRadius: 22,
                background:
                  layer % 2 === 0
                    ? 'linear-gradient(135deg, rgba(56,189,248,0.16), rgba(15,23,42,0.35), rgba(52,211,153,0.16))'
                    : 'linear-gradient(135deg, rgba(249,115,22,0.12), rgba(15,23,42,0.35), rgba(56,189,248,0.18))',
                border: '1px solid rgba(186, 230, 253, 0.28)',
                boxShadow: 'inset 0 0 22px rgba(56,189,248,0.14)',
                transform: 'rotateX(68deg) rotateZ(45deg)',
                animationDelay: `${-layer * 2.5}s`,
              }}
            />
          ))}
        </div>

        {/* Metallic Chrome Floating Orbs */}
        <div
          className="pointer-events-none absolute left-[18%] top-[42%] h-12 w-12 rounded-full ax-float-slow"
          style={{
            background:
              'radial-gradient(circle at 30% 28%, #ffffff 0%, #bae6fd 22%, #334155 58%, #020617 100%)',
            boxShadow: '0 12px 30px rgba(0,0,0,0.7), inset -4px -4px 10px rgba(56,189,248,0.35)',
          }}
        />
        <div
          className="pointer-events-none absolute left-[70%] top-[52%] h-10 w-10 rounded-full ax-float-reverse"
          style={{
            background:
              'radial-gradient(circle at 32% 28%, #ffffff 0%, #fed7aa 24%, #475569 60%, #020617 100%)',
            boxShadow: '0 12px 28px rgba(0,0,0,0.7), inset -3px -3px 8px rgba(249,115,22,0.35)',
          }}
        />
        <div
          className="pointer-events-none absolute left-[84%] top-[24%] h-7 w-7 rounded-full ax-float-slow"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, #ffffff 0%, #93c5fd 28%, #1e293b 65%, #020617 100%)',
            boxShadow: '0 8px 20px rgba(0,0,0,0.7)',
          }}
        />

        {/* Real 3D Infinitely Rotating 360-Degree Glass Cubes */}
        {CUBES.map((cube) => (
          <GlassCube3D key={cube.id} spec={cube} />
        ))}
      </motion.div>
    </div>
  );
}
