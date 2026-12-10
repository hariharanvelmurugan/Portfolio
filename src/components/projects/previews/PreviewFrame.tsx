import type { ReactNode } from 'react';
import { cn } from '../../../utils/cn';

export interface PreviewPalette {
  bg: string;
  bar: string;
  border: string;
  text: string;
  muted: string;
  accent: string;
}

interface PreviewFrameProps {
  label: string;
  description: string;
  palette: PreviewPalette;
  className?: string;
  children: ReactNode;
}

/**
 * Browser-style chrome around illustrative dashboard previews.
 * All preview content is decorative example data, clearly labelled as illustrative.
 */
export function PreviewFrame({ label, description, palette, className, children }: PreviewFrameProps) {
  return (
    <div
      role="img"
      aria-label={`${description} (illustrative conceptual preview)`}
      className={cn('select-none-all overflow-hidden rounded-xl border', className)}
      style={{ backgroundColor: palette.bg, borderColor: palette.border }}
    >
      <div
        className="flex items-center justify-between gap-2 border-b px-3 py-2"
        style={{ backgroundColor: palette.bar, borderColor: palette.border }}
        aria-hidden="true"
      >
        <span className="flex items-center gap-1">
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: palette.muted, opacity: 0.35 }}
            />
          ))}
        </span>
        <span className="truncate font-mono text-[9px]" style={{ color: palette.muted }}>
          {label}
        </span>
        <span
          className="rounded-full border px-1.5 py-px font-mono text-[7px] uppercase tracking-[0.12em]"
          style={{ borderColor: palette.border, color: palette.muted }}
        >
          Illustrative
        </span>
      </div>
      <div aria-hidden="true" className="p-3 sm:p-4">
        {children}
      </div>
    </div>
  );
}
