import { cn } from '../../utils/cn';

interface BrandIconProps {
  className?: string;
}

/** LinkedIn brand mark (lucide no longer ships brand icons). */
export function LinkedInIcon({ className }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn('h-4 w-4 shrink-0', className)}
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28Z" />
      <path d="M6.94 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM8.73 20.45H5.16V9h3.57v11.45Z" />
    </svg>
  );
}

/** GitHub mark. */
export function GitHubIcon({ className }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn('h-4 w-4 shrink-0', className)}
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.17c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.03 1.76 2.69 1.25 3.34.96.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.18-1.49 3.14-1.18 3.14-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.04.77 2.1v3.11c0 .3.21.67.8.55A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

/** GitLab brand mark. */
export function GitLabIcon({ className }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn('h-4 w-4 shrink-0', className)}
      aria-hidden="true"
    >
      <path d="m23.6 9.59-.03-.09-3.26-8.5a.85.85 0 0 0-.34-.4.88.88 0 0 0-1 .05.88.88 0 0 0-.29.45l-2.2 6.73H7.52L5.32 1.1a.87.87 0 0 0-.29-.45.88.88 0 0 0-1-.05.87.87 0 0 0-.34.4L.42 9.5l-.03.09a6.07 6.07 0 0 0 2.01 7.01l.01.01.03.02 4.97 3.72 2.46 1.86 1.5 1.13a1.02 1.02 0 0 0 1.23 0l1.5-1.13 2.46-1.86 5-3.74.01-.01a6.07 6.07 0 0 0 2.02-7.01Z" />
    </svg>
  );
}
