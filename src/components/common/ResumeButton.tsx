import { Download, Loader2 } from 'lucide-react';
import { useResumeAvailability } from '../../hooks/useResumeAvailability';
import { personal } from '../../data/personal';
import { cn } from '../../utils/cn';

interface ResumeButtonProps {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: 'h-9 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-11 sm:h-12 px-5 sm:px-6 text-sm sm:text-[15px]',
};

/**
 * Download Resume with graceful degradation: when the real PDF has not been
 * supplied yet, the action is visibly disabled instead of linking to a broken file.
 */
export function ResumeButton({ variant = 'secondary', size = 'md', className }: ResumeButtonProps) {
  const status = useResumeAvailability();
  const label =
    status === 'available' ? 'Download Resume' : status === 'checking' ? 'Resume' : 'Resume coming soon';
  const title =
    status === 'available'
      ? 'Download resume (PDF)'
      : 'The resume PDF will be available here once uploaded';

  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium tracking-tight transition-colors duration-300',
    variant === 'primary'
      ? 'bg-accent text-white hover:bg-accent/90'
      : 'border border-line bg-surface/70 text-foreground hover:border-accent/50',
    sizeClasses[size],
    status !== 'available' && 'cursor-not-allowed opacity-70 hover:border-line',
    className,
  );

  if (status === 'available') {
    return (
      <a
        href={personal.resumePath}
        download="Hariharan_V_Resume.pdf"
        className={classes}
        title={title}
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      disabled
      aria-disabled="true"
      title={title}
      className={classes}
    >
      {status === 'checking' ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        <Download className="h-4 w-4" aria-hidden="true" />
      )}
      <span>{label}</span>
    </button>
  );
}
