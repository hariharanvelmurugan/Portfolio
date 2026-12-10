import type { Transition } from 'motion/react';

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_SOFT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const springSoft: Transition = { type: 'spring', stiffness: 220, damping: 28, mass: 0.9 };

export const revealTransition = (delay = 0): Transition => ({
  duration: 0.7,
  delay,
  ease: EASE_SOFT,
});
