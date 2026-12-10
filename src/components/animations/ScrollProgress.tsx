import { motion, useScroll, useSpring } from 'motion/react';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

/** Thin page scroll progress indicator at the top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28, mass: 0.4 });
  const reduceMotion = usePrefersReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-accent via-accent2 to-accent3"
      style={{ scaleX: reduceMotion ? scrollYProgress : smoothProgress }}
    />
  );
}
