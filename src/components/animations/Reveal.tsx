import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { EASE_SOFT } from '../../utils/motion';
import { cn } from '../../utils/cn';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}

/** Fade-up scroll reveal used across sections. */
export function Reveal({ children, className, delay = 0, y = 26, once = true }: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-70px' }}
      transition={{ duration: 0.7, delay, ease: EASE_SOFT }}
    >
      {children}
    </motion.div>
  );
}
