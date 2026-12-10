import { motion, useReducedMotion } from 'motion/react';
import { EASE_SOFT } from '../../utils/motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  once?: boolean;
}

/** Word-by-word masked text reveal for headings. */
export function AnimatedText({ text, className, delay = 0, once = true }: AnimatedTextProps) {
  const reduceMotion = useReducedMotion();
  const words = text.split(' ');

  if (reduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          // The in-view trigger sits on the overflow-hidden wrapper: the inner
          // span starts translated out of that clip, so observing it directly
          // would report zero intersection and never start the reveal.
          <motion.span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom"
            initial="hidden"
            whileInView="visible"
            viewport={{ once, margin: '-60px' }}
          >
            <motion.span
              className="inline-block will-change-transform"
              variants={{
                hidden: { y: '115%' },
                visible: {
                  y: 0,
                  transition: { duration: 0.65, delay: delay + index * 0.04, ease: EASE_SOFT },
                },
              }}
            >
              {word}
              {index < words.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </motion.span>
        ))}
      </span>
    </span>
  );
}
