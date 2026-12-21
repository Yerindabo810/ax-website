import * as React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface CubeSpec {
  id: string;
  size: number;
  x: string;
  y: string;
  spinClass: string;
  accent: 'cyan' | 'orange' | 'prism' | 'emerald';
  delay?: string;
}

const CUBES: CubeSpec[] = [
  {
    id: 'main-prism',
    size: 124,
    x: '52%',
    y: '36%',
    spinClass: 'ax-cube-spin-1',
    accent: 'prism',
  },
  {
    id: 'cyan-mid',
    size: 92,
    x: '25%',
    y: '54%',
    spinClass: 'ax-cube-spin-2',
    accent: 'cyan',
    delay: '-4s',
  },
  {
    id: 'orange-top',
    size: 74,
    x: '77%',
    y: '16%',
    spinClass: 'ax-cube-spin-3',
    accent: 'orange',
    delay: '-7s',
  },
  {
    id: 'top-left-mid',
    size: 66,
    x: '24%',
    y: '16%',
    spinClass: 'ax-cube-spin-4',
    accent: 'cyan',
    delay: '-2s',
  },
  {
    id: 'emerald-low',
    size: 62,
    x: '75%',
    y: '72%',
    spinClass: 'ax-cube-spin-2',
    accent: 'emerald',
    delay: '-5s',
  },
  {
    id: 'mini-1',
    size: 36,
    x: '87%',
    y: '44%',
    spinClass: 'ax-cube-spin-fast',
    accent: 'prism',
    delay: '-1.5s',
  },
  {
    id: 'mini-2',
    size: 32,
    x: '49%',
    y: '10%',
    spinClass: 'ax-cube-spin-fast-rev',
    accent: 'orange',
    delay: '-5s',
  },
  {
    id: 'mini-3',
    size: 40,
    x: '14%',
    y: '78%',
    spinClass: 'ax-cube-spin-3',
    accent: 'prism',
    delay: '-8s',
  },
];

const ACCENT_STYLES: Record<
  CubeSpec['accent'],
  { bg: string; border: string; innerGlow: string }
> = {
  prism: {
    bg: 'linear-gradient(135deg, rgba(125,211,252,0.28) 0%, rgba(15,23,42,0.52) 48%, rgba(249,115,22,0.24) 100%)',
    border: 'rgba(186, 230, 253, 0.62)',
    innerGlow: 'inset 0 0 18px rgba(56,189,248,0.22)',
  },
  cyan: {
    bg: 'linear-gradient(145deg, rgba(56,189,248,0.3) 0%, rgba(15,23,42,0.55) 55%, rgba(37,99,235,0.28) 100%)',
    border: 'rgba(125, 211, 252, 0.58)',
    innerGlow: 'inset 0 0 16px rgba(56,189,248,0.26)',
  },
  orange: {
    bg: 'linear-gradient(135deg, rgba(251,146,60,0.3) 0%, rgba(15,23,42,0.52) 55%, rgba(56,189,248,0.2) 100%)',
    border: 'rgba(253, 186, 116, 0.62)',
    innerGlow: 'inset 0 0 16px rgba(249,115,22,0.25)',
  },
  emerald: {
    bg: 'linear-gradient(135deg, rgba(52,211,153,0.28) 0%, rgba(15,23,42,0.52) 55%, rgba(56,189,248,0.22) 100%)',
    border: 'rgba(110, 231, 183, 0.56)',
    innerGlow: 'inset 0 0 16px rgba(52,211,153,0.24)',
  },
};

function GlassCube3D({ spec }: { spec: CubeSpec }) {
  const half = spec.size / 2;
  const palette = ACCENT_STYLES[spec.accent];

  const faceBase: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: spec.size,
    height: spec.size,
    background: palette.bg,
    border: `1px solid ${palette.border}`,
    boxShadow: palette.innerGlow,
    backfaceVisibility: 'visible',
    borderRadius: 0,
    boxSizing: 'border-box',
    pointerEvents: 'none',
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
    >
      {/* Pure GPU-composited 360-degree rotating 3D cube (zero backdrop-filter thrashing) */}
      <div
        className={spec.spinClass}
        style={{
          position: 'relative',
          width: spec.size,
          height: spec.size,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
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

  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 90,
    damping: 22,
  });
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 90,
    damping: 22,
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
      className="relative w-full h-[270px] sm:h-[400px] lg:h-[520px] overflow-hidden select-none"
      style={{
        perspective: '1200px',
        background:
          'radial-gradient(circle at 52% 48%, rgba(56,189,248,0.18) 0%, rgba(37,99,235,0.08) 38%, transparent 68%), radial-gradient(circle at 76% 24%, rgba(249,115,22,0.14) 0%, transparent 45%)',
      }}
    >
      {/* Interactive tilted 3D scene (uniform scale3d keeps all 6 cube faces tightly joined on mobile & tablet) */}
      <div className="w-full h-full origin-center ax-cubes-stage-scale" style={{ transformStyle: 'preserve-3d' }}>
      <motion.div
        style={{
          rotateX: tiltX,
          rotateY: tiltY,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
        className="relative w-full h-full"
      >
        {/* Layered Rotating Isometric Glass Platform Stack */}
        <div
          className="pointer-events-none absolute left-1/2 top-[68%] -translate-x-1/2 -translate-y-1/2"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {[0, 1, 2, 3].map((layer) => {
            const dim = 206 - layer * 18;
            return (
              <div
                key={layer}
                className="ax-plate-spin"
                style={{
                  position: 'absolute',
                  width: dim,
                  height: dim,
                  left: -dim / 2,
                  top: -dim / 2 - layer * 17,
                  borderRadius: 22,
                  background:
                    layer % 2 === 0
                      ? 'linear-gradient(135deg, rgba(56,189,248,0.16), rgba(15,23,42,0.38), rgba(52,211,153,0.16))'
                      : 'linear-gradient(135deg, rgba(249,115,22,0.13), rgba(15,23,42,0.38), rgba(56,189,248,0.18))',
                  border: '1px solid rgba(186, 230, 253, 0.3)',
                  willChange: 'transform',
                  animationDelay: `${-layer * 3}s`,
                }}
              />
            );
          })}
        </div>

        {/* Metallic Chrome Floating Orbs */}
        <div
          className="pointer-events-none absolute left-[18%] top-[42%] h-12 w-12 rounded-full ax-float-slow"
          style={{
            background:
              'radial-gradient(circle at 30% 28%, #ffffff 0%, #bae6fd 22%, #334155 58%, #020617 100%)',
            boxShadow: '0 10px 24px rgba(0,0,0,0.65)',
            willChange: 'transform',
          }}
        />
        <div
          className="pointer-events-none absolute left-[70%] top-[52%] h-10 w-10 rounded-full ax-float-reverse"
          style={{
            background:
              'radial-gradient(circle at 32% 28%, #ffffff 0%, #fed7aa 24%, #475569 60%, #020617 100%)',
            boxShadow: '0 10px 22px rgba(0,0,0,0.65)',
            willChange: 'transform',
          }}
        />
        <div
          className="pointer-events-none absolute left-[84%] top-[24%] h-7 w-7 rounded-full ax-float-slow"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, #ffffff 0%, #93c5fd 28%, #1e293b 65%, #020617 100%)',
            boxShadow: '0 8px 18px rgba(0,0,0,0.65)',
            willChange: 'transform',
          }}
        />

        {/* Real 3D Infinitely Rotating 360-Degree Glass Cubes */}
        {CUBES.map((cube) => (
          <GlassCube3D key={cube.id} spec={cube} />
        ))}
      </motion.div>
      </div>
    </div>
  );
}
