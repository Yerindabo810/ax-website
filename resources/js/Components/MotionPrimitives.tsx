import * as React from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useInView,
} from 'framer-motion';
import { cn } from '@/lib/utils';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0%' }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0B4FB8] via-blue-500 to-[#F97316] shadow-[0_0_12px_rgba(249,115,22,0.55)] z-[100] pointer-events-none"
    />
  );
}

export function PageTransition({
  children,
  pageKey,
  className,
}: {
  children: React.ReactNode;
  pageKey: string;
  className?: string;
}) {
  return (
    <motion.div
      key={pageKey}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale';
  blur?: boolean;
}

export function FadeInUp({
  children,
  className,
  delay = 0,
  duration = 0.62,
  yOffset = 28,
  direction = 'up',
  blur = false,
}: RevealProps) {
  const initialState: Record<string, number | string> = { opacity: 0 };

  if (direction === 'up') initialState.y = yOffset;
  else if (direction === 'down') initialState.y = -yOffset;
  else if (direction === 'left') initialState.x = 32;
  else if (direction === 'right') initialState.x = -32;
  else if (direction === 'scale') initialState.scale = 0.94;

  if (blur) initialState.filter = 'blur(6px)';

  return (
    <motion.div
      initial={initialState}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
      }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: EASE_OUT_EXPO }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({
  children,
  className,
  stagger = 0.09,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren: 0.04 },
        },
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24, scale: 0.97 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.54, ease: EASE_OUT_EXPO },
        },
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

interface RevealImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'lazy' | 'eager';
  hoverZoom?: boolean;
  delay?: number;
  transparentBg?: boolean;
}

/**
 * Progressive blur-to-sharp image loader with shimmer skeleton and scroll-triggered settle.
 */
export function RevealImage({
  src,
  alt,
  className,
  containerClassName,
  loading = 'lazy',
  hoverZoom = true,
  delay = 0,
  transparentBg = false,
}: RevealImageProps) {
  const imgRef = React.useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    setLoaded(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.58, delay, ease: EASE_OUT_EXPO }}
      className={cn(
        'relative overflow-hidden group/img',
        !transparentBg && 'bg-slate-100',
        containerClassName
      )}
    >
      {/* Shimmer skeleton while image downloads */}
      {!loaded && !transparentBg && (
        <div
          aria-hidden="true"
          className="absolute inset-0 ax-shimmer pointer-events-none z-10"
        />
      )}

      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={cn(
          'transition-all duration-700 ease-out will-change-transform',
          loaded
            ? 'opacity-100 scale-100 blur-0'
            : 'opacity-0 scale-[1.04] blur-md',
          hoverZoom && 'group-hover/img:scale-[1.035]',
          className
        )}
      />
    </motion.div>
  );
}

/**
 * Scroll-linked vertical parallax wrapper for floating cards, mockups, and accents.
 */
export function ParallaxFloat({
  children,
  className,
  offset = 28,
}: {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={cn(className)}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/**
 * Smooth scroll-triggered count-up number for KPI metrics (e.g. 15+, 3+, 90).
 */
export function AnimatedCounter({
  to,
  suffix = '',
  prefix = '',
  duration = 1.25,
  className,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [value, setValue] = React.useState(0);

  React.useEffect(() => {
    if (!inView) return;
    let frameId = 0;
    const start = performance.now();
    const totalMs = Math.max(300, duration * 1000);

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / totalMs);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * to));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className={cn(className)}>
      {prefix}
      {inView ? value : 0}
      {suffix}
    </span>
  );
}

/**
 * Tactile hover-lift card with crisp shadow & subtle spring motion.
 */
export function InteractiveCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className={cn('h-full', className)}
    >
      {children}
    </motion.div>
  );
}
