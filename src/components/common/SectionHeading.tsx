import { AnimatedText } from '../animations/AnimatedText';
import { Reveal } from '../animations/Reveal';
import { cn } from '../../utils/cn';

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  /** Optional id applied to the h2, for aria-labelledby on the wrapping section. */
  id?: string;
}

export function SectionHeading({
  label,
  title,
  description,
  align = 'left',
  className,
  id,
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <div className={cn('max-w-3xl', centered && 'mx-auto text-center', className)}>
      <Reveal>
        <div
          className={cn(
            'flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-accent2 sm:text-xs',
            centered && 'justify-center',
          )}
        >
          <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-accent to-accent2" />
          {label}
        </div>
      </Reveal>
      <h2
        id={id}
        className="mt-5 font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.08] tracking-tight text-foreground text-balance"
      >
        <AnimatedText text={title} />
      </h2>
      {description && (
        <Reveal delay={0.15}>
          <p className={cn('mt-5 text-base leading-relaxed text-muted sm:text-lg', centered && 'mx-auto')}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
