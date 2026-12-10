import type { PreviewKind, ProjectImage } from '../../types';
import { SecurePulsePreview } from './previews/SecurePulsePreview';
import { BudgiePreview } from './previews/BudgiePreview';
import { ConvexPreview } from './previews/ConvexPreview';
import { TixiePreview } from './previews/TixiePreview';
import { PondicherryPreview } from './previews/PondicherryPreview';
import { ScreenshotPreview } from './previews/ScreenshotPreview';

interface ProjectPreviewProps {
  kind: PreviewKind;
  /** Real product screenshot — takes precedence over the illustrative mock. */
  image?: ProjectImage;
  label?: string;
  className?: string;
}

export function ProjectPreview({ kind, image, label, className }: ProjectPreviewProps) {
  if (image) {
    return <ScreenshotPreview image={image} label={label ?? 'live application'} className={className} />;
  }

  switch (kind) {
    case 'securepulse':
      return <SecurePulsePreview className={className} />;
    case 'budgie':
      return <BudgiePreview className={className} />;
    case 'convex':
      return <ConvexPreview className={className} />;
    case 'tixie':
      return <TixiePreview className={className} />;
    case 'pondicherry':
      return <PondicherryPreview className={className} />;
  }
}
