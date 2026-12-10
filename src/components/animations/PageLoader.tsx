import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Logo } from '../common/Logo';
import { EASE_OUT_EXPO } from '../../utils/motion';

const SESSION_KEY = 'hv-intro-shown';

/** Minimal first-visit intro with the HV monogram. Never delays access beyond ~0.8s. */
export function PageLoader() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem(SESSION_KEY) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        /* no-op */
      }
    }, 850);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && !reduceMotion && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          >
            <Logo size={64} animated />
          </motion.div>
          <div className="overflow-hidden">
            <motion.p
              className="font-mono text-[11px] uppercase tracking-[0.4em] text-muted"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease: EASE_OUT_EXPO }}
            >
              Hariharan V
            </motion.p>
          </div>
          <motion.div
            className="h-px w-32 overflow-hidden rounded-full bg-line"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.div
              className="h-full w-full origin-left bg-gradient-to-r from-accent to-accent2"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.25, ease: EASE_OUT_EXPO }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
