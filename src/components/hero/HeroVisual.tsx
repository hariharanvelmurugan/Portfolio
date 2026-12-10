import { useRef, type ReactNode } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { CodeEditor } from './CodeEditor';
import { TechIcon } from '../common/TechIcon';
import { useHasFinePointer } from '../../hooks/useMediaQuery';
import { EASE_OUT_EXPO } from '../../utils/motion';
import { cn } from '../../utils/cn';

interface FloatChip {
  name: string;
  position: string;
  depth: number;
  delay: number;
  duration: number;
}

const CHIPS: FloatChip[] = [
  { name: 'React', position: '-left-2 top-[13%] sm:-left-5', depth: 18, delay: 0.45, duration: 5.4 },
  { name: 'TypeScript', position: '-right-1 top-[7%] sm:-right-4', depth: 26, delay: 0.6, duration: 6.2 },
  { name: 'JavaScript', position: '-left-3 bottom-[15%] sm:-left-7', depth: 30, delay: 0.75, duration: 6.8 },
  { name: 'Redux', position: '-right-2 bottom-[6%] sm:-right-5', depth: 22, delay: 0.9, duration: 5.8 },
];

function ParallaxLayer({
  mx,
  my,
  depth,
  className,
  children,
}: {
  mx: MotionValue<number>;
  my: MotionValue<number>;
  depth: number;
  className?: string;
  children: ReactNode;
}) {
  const x = useTransform(mx, (value) => value * depth);
  const y = useTransform(my, (value) => value * depth);
  return (
    <motion.div style={{ x, y }} className={className}>
      {children}
    </motion.div>
  );
}

function FloatChipView({
  chip,
  mx,
  my,
  enabled,
}: {
  chip: FloatChip;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  enabled: boolean;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <ParallaxLayer
      mx={mx}
      my={my}
      depth={chip.depth}
      className={cn('absolute z-20', chip.position)}
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.7, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: chip.delay, duration: 0.55, ease: EASE_OUT_EXPO }}
        className="flex items-center gap-2 rounded-xl border border-line bg-elevated/90 px-2.5 py-2 shadow-[0_12px_32px_-16px_rgba(2,6,23,0.55)] backdrop-blur-sm"
      >
        <motion.span
          className="flex items-center gap-2"
          animate={enabled ? { y: [0, -5, 0] } : undefined}
          transition={{ duration: chip.duration, repeat: Infinity, ease: 'easeInOut', delay: chip.delay }}
        >
          <TechIcon name={chip.name} className="h-4 w-4" />
          <span className="font-mono text-[10px] text-muted">{chip.name}</span>
        </motion.span>
      </motion.div>
    </ParallaxLayer>
  );
}

/** Interactive developer-themed hero visual: code editor, orbiting ring, floating tech. */
export function HeroVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smoothX = useSpring(mx, { stiffness: 120, damping: 20, mass: 0.6 });
  const smoothY = useSpring(my, { stiffness: 120, damping: 20, mass: 0.6 });
  const finePointer = useHasFinePointer();
  const reduceMotion = useReducedMotion();
  const parallaxEnabled = finePointer && !reduceMotion;

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!parallaxEnabled || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mx.set(Math.max(-0.5, Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5)));
    my.set(Math.max(-0.5, Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5)));
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative mx-auto w-full max-w-[540px] px-4 py-8 sm:px-8 lg:max-w-none lg:px-2"
      initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.25, ease: EASE_OUT_EXPO }}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -right-10 -top-6 h-56 w-56 rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-8 -left-10 h-64 w-64 rounded-full bg-accent2/10 blur-3xl"
      />

      {/* Orbit ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[118%] w-[118%] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="h-full w-full rounded-full border border-line/40" />
        <div className="absolute inset-0 animate-orbit motion-reduce:animate-none">
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent2 shadow-[0_0_16px_2px_var(--accent-2)]" />
        </div>
        <div className="absolute inset-6 rounded-full border border-dashed border-line/30" />
      </div>

      {/* Decorative crosses */}
      <span
        aria-hidden="true"
        className="absolute -top-2 right-6 hidden font-mono text-lg text-accent2/50 sm:block"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-2 hidden font-mono text-lg text-accent3/50 sm:block"
      >
        +
      </span>

      <CodeEditor startDelay={1100} />

      {CHIPS.map((chip) => (
        <FloatChipView key={chip.name} chip={chip} mx={smoothX} my={smoothY} enabled={parallaxEnabled} />
      ))}
    </motion.div>
  );
}
