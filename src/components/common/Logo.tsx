import { cn } from '../../utils/cn';

interface LogoProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/** Original HV monogram — geometric H and V strokes inside a gradient ring. */
export function Logo({ size = 36, className, animated = false }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="Hariharan V monogram"
      className={cn('shrink-0', className)}
    >
      <defs>
        <linearGradient id="hv-logo-gradient" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--accent)" />
          <stop offset="0.55" stopColor="var(--accent-2)" />
          <stop offset="1" stopColor="var(--accent-3)" />
        </linearGradient>
      </defs>
      <rect
        x="1.5"
        y="1.5"
        width="45"
        height="45"
        rx="13"
        stroke="url(#hv-logo-gradient)"
        strokeWidth="1.6"
        opacity="0.65"
      />
      <g
        stroke="url(#hv-logo-gradient)"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        <path d="M12 15.5v17" />
        <path d="M23 15.5v17" />
        <path d="M12 24h11" />
        <path d="M27.5 15.5 34 32.5l6.5-17" />
      </g>
      {animated && (
        <circle cx="40.5" cy="7.5" r="2.4" fill="url(#hv-logo-gradient)" className="animate-pulse" />
      )}
    </svg>
  );
}
