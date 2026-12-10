import { TechIcon } from './TechIcon';
import { cn } from '../../utils/cn';

interface TechBadgeProps {
  name: string;
  className?: string;
  interactive?: boolean;
}

export function TechBadge({ name, className, interactive = true }: TechBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md border border-line bg-elevated/80 px-2.5 py-1 font-mono text-[11px] text-muted',
        interactive &&
          'transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-foreground',
        className,
      )}
    >
      <TechIcon name={name} className="h-3.5 w-3.5" />
      {name}
    </span>
  );
}
