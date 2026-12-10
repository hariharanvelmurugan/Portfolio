import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { Project, PreviewKind } from '../../types';
import { ProjectPreview } from './ProjectPreview';
import { TechBadge } from '../common/TechBadge';
import { cn } from '../../utils/cn';
import { urlHost } from '../../utils/url';
import { useHasFinePointer } from '../../hooks/useMediaQuery';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 160, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 160, damping: 20 });
  const finePointer = useHasFinePointer();
  const reduceMotion = useReducedMotion();
  const tiltEnabled = finePointer && !reduceMotion;

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!tiltEnabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    rotateY.set((((event.clientX - rect.left) / rect.width) - 0.5) * 4);
    rotateX.set(-((((event.clientY - rect.top) / rect.height) - 0.5) * 4));
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const techBadges = Array.from(new Set(project.techStack.flatMap((group) => group.items))).slice(0, featured ? 6 : 4);
  const previewLabel = urlHost(project.visitUrl);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn('relative', featured && 'lg:col-span-2')}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={tiltEnabled ? { rotateX: springX, rotateY: springY, transformPerspective: 1200 } : undefined}
        className="h-full will-change-transform"
      >
        <Link
          to={`/projects/${project.slug}`}
          aria-label={`View ${project.name} case study`}
          className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/40 p-4 transition-colors duration-500 hover:border-accent/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:p-6"
        >
          <div
            className={cn(
              'grid h-full gap-6',
              featured && 'lg:grid-cols-[1fr_1.08fr] lg:items-center lg:gap-8',
            )}
          >
            {/* Content */}
            <div className={cn('order-2 flex flex-col', featured ? 'lg:order-1' : 'mt-1')}>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-accent2">{project.number}</span>
                <span className="h-px w-6 bg-line" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                  {project.categoryLabel}
                </span>
              </div>

              <div className="mt-2.5 flex items-start justify-between gap-3">
                <h3
                  className={cn(
                    'font-display font-semibold tracking-tight text-foreground',
                    featured ? 'text-2xl sm:text-3xl lg:text-[2rem]' : 'text-xl sm:text-2xl',
                  )}
                >
                  {project.name}
                </h3>
              </div>

              <p
                className={cn(
                  'mt-2.5 text-sm leading-relaxed text-muted',
                  featured ? 'line-clamp-3' : 'line-clamp-2',
                )}
              >
                {project.overview}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.badges.slice(0, featured ? 3 : 2).map((badge) => (
                  <span
                    key={badge}
                    className="rounded-md border border-accent/25 bg-accent/10 px-2 py-0.5 font-mono text-[10px] text-accent2"
                  >
                    {badge}
                  </span>
                ))}
                {techBadges.map((tech) => (
                  <TechBadge key={tech} name={tech} interactive={false} />
                ))}
              </div>

              <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                View Case Study
                <span className="grid h-7 w-7 place-items-center rounded-full border border-line transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </span>
            </div>

            {/* Preview */}
            <div className={cn('order-1 overflow-hidden rounded-xl', featured ? 'lg:order-2' : '')}>
              <div className="transition-transform duration-700 ease-out group-hover:scale-[1.025]">
                <ProjectPreview
                  kind={project.preview as PreviewKind}
                  image={project.previewImage}
                  label={previewLabel}
                />
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    </motion.article>
  );
}
