import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useHasFinePointer, usePrefersReducedMotion } from '../../hooks/useMediaQuery';

/** Soft trailing ring that follows the cursor on fine-pointer desktop devices only. */
export function CursorGlow() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const springX = useSpring(x, { stiffness: 380, damping: 34, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 380, damping: 34, mass: 0.5 });
  const finePointer = useHasFinePointer();
  const reduceMotion = usePrefersReducedMotion();
  const enabled = finePointer && !reduceMotion;

  useEffect(() => {
    if (!enabled) return;
    const onMove = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[65] hidden lg:block"
      style={{ x: springX, y: springY }}
    >
      <div className="h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/35 bg-accent/5 backdrop-blur-[1px]" />
    </motion.div>
  );
}
