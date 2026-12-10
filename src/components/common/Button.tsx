import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'lg';

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-white hover:bg-accent/90 shadow-[0_10px_36px_-14px_var(--accent)] border border-transparent',
  secondary:
    'border border-line bg-surface/70 text-foreground hover:border-accent/50 hover:bg-surface',
  ghost: 'border border-transparent text-muted hover:text-foreground hover:bg-surface',
};

const sizes: Record<Size, string> = {
  md: 'h-10 px-4 text-sm',
  lg: 'h-11 sm:h-12 px-5 sm:px-6 text-sm sm:text-[15px]',
};

interface ButtonBaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}

interface ButtonAsButton extends ButtonBaseProps {
  href?: undefined;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  'aria-label'?: string;
}

interface ButtonAsLink extends ButtonBaseProps {
  href: string;
  external?: boolean;
  download?: boolean | string;
  onClick?: () => void;
}

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function isLinkButton(props: ButtonProps): props is ButtonAsLink {
  return Boolean(props.href);
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-lg font-medium tracking-tight transition-[background-color,border-color,color,box-shadow] duration-300 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50';

export function Button(props: ButtonProps) {
  const { children, variant = 'primary', size = 'md', className } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  if (isLinkButton(props)) {
    const external = props.external ?? props.href.startsWith('http');
    return (
      <a
        href={props.href}
        className={classes}
        onClick={props.onClick}
        download={props.download}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      className={classes}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={props['aria-label']}
    >
      {children}
    </button>
  );
}
