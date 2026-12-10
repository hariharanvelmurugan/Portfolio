import type { ProjectImage } from '../../../types';
import { cn } from '../../../utils/cn';

interface ScreenshotPreviewProps {
  image: ProjectImage;
  /** Short product label shown in the browser chrome bar. */
  label: string;
  className?: string;
  /** Skip the browser chrome (used for gallery tiles). */
  bare?: boolean;
}

/**
 * Real product screenshot rendered inside a browser-style frame.
 * Images are cropped from the top so the application header stays visible.
 */
export function ScreenshotPreview({ image, label, className, bare = false }: ScreenshotPreviewProps) {
  const img = (
    <img
      src={image.src}
      alt={image.alt}
      loading="lazy"
      decoding="async"
      className="aspect-[2/1] w-full object-cover object-top"
    />
  );

  if (bare) {
    return (
      <div className={cn('overflow-hidden rounded-lg border border-line bg-surface', className)}>
        {img}
      </div>
    );
  }

  return (
    <div className={cn('overflow-hidden rounded-xl border border-line bg-elevated', className)}>
      <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-2">
        <span className="flex items-center gap-1" aria-hidden="true">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="h-1.5 w-1.5 rounded-full bg-subtle/40" />
          ))}
        </span>
        <span className="truncate font-mono text-[9px] text-subtle">{label}</span>
        <span className="rounded-full border border-accent/30 bg-accent/10 px-1.5 py-px font-mono text-[7px] uppercase tracking-[0.12em] text-accent2">
          Live
        </span>
      </div>
      <div className="relative">{img}</div>
    </div>
  );
}
