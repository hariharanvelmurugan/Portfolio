import { useRef, type ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/** Card wrapper with a cursor-following radial spotlight (CSS variables, no re-renders). */
export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  return (
    <div ref={ref} onMouseMove={handleMove} className={cn('spotlight-card', className)}>
      {children}
    </div>
  );
}
