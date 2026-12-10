import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Info,
  Layers,
} from 'lucide-react';
import { getProjectBySlug, getProjectNeighbors } from '../data/projects';
import { ProjectPreview } from '../components/projects/ProjectPreview';
import { ScreenshotPreview } from '../components/projects/previews/ScreenshotPreview';
import { ArchitectureDiagram } from '../components/projects/ArchitectureDiagram';
import { Reveal } from '../components/animations/Reveal';
import { TechBadge } from '../components/common/TechBadge';
import { usePageMeta } from '../hooks/usePageMeta';
import { urlHost } from '../utils/url';
import { NotFound } from './NotFound';

function BlockHeading({ id, index, title }: { id: string; index: string; title: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-accent to-accent2" />
      <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent2">
        {index} —
      </span>
      <h2 id={id} className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
        {title}
      </h2>
    </div>
  );
}

export function ProjectDetails() {
  const { slug = '' } = useParams();
  const navigate = useNavigate();
  const project = getProjectBySlug(slug);

  usePageMeta({
    title: project ? `${project.name} — Case Study | Hariharan V` : 'Project Not Found | Hariharan V',
    description: project
      ? `${project.name} — ${project.tagline} Case study by Hariharan V, Frontend Developer.`
      : 'The requested project case study could not be found.',
    path: `/projects/${slug}`,
  });

  if (!project) {
    return <NotFound />;
  }

  const { previous, next } = getProjectNeighbors(project.slug);

  return (
    <article className="relative pb-20 pt-28 sm:pt-32">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[420px] bg-gradient-to-b from-accent/[0.06] to-transparent"
      />
      <div className="container-hv">
        {/* Back link */}
        <Reveal>
          <a
            href="/#projects"
            onClick={(event) => {
              event.preventDefault();
              navigate('/', { state: { scrollTo: 'projects' } });
            }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 font-mono text-[11px] text-muted transition-colors duration-300 hover:border-accent/40 hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Projects
          </a>
        </Reveal>

        {/* Header */}
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_320px] lg:items-end">
          <Reveal delay={0.06}>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent2">
              {project.number} / Case Study
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.2rem)] font-semibold leading-[1.02] tracking-tight text-foreground">
              {project.name}
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-muted">{project.fullTitle}</p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
              {project.categoryLabel}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {project.badges.map((badge) => (
                <li
                  key={badge}
                  className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-accent2"
                >
                  {badge}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {project.visitUrl && (
                <a
                  href={project.visitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-transparent bg-accent px-5 text-sm font-medium text-white shadow-[0_10px_36px_-14px_var(--accent)] transition-colors duration-300 hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Visit Application
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <a
                href="/#projects"
                onClick={(event) => {
                  event.preventDefault();
                  navigate('/', { state: { scrollTo: 'projects' } });
                }}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-surface/70 px-5 text-sm font-medium text-foreground transition-colors duration-300 hover:border-accent/50"
              >
                All Projects
              </a>
            </div>
            {project.visitNote && (
              <p className="mt-2.5 font-mono text-[10px] text-subtle">{project.visitNote}</p>
            )}
          </Reveal>

          {/* Details sidebar */}
          <Reveal delay={0.12}>
            <aside className="rounded-xl border border-line bg-surface/50 p-5">
              <h2 className="font-mono text-[10px] uppercase tracking-[0.24em] text-subtle">
                Project Details
              </h2>
              <dl className="mt-4 space-y-3.5">
                {project.meta.map((item) => (
                  <div key={item.label}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm text-foreground/90">{item.value}</dd>
                  </div>
                ))}
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                    Category
                  </dt>
                  <dd className="mt-1 text-sm text-foreground/90">{project.categoryLabel}</dd>
                </div>
              </dl>
            </aside>
          </Reveal>
        </div>

        {/* Preview — real screenshot when supplied, otherwise illustrative mock */}
        <Reveal delay={0.08} className="mt-12">
          <div className="rounded-2xl border border-line bg-surface/40 p-3 sm:p-5">
            <ProjectPreview
              kind={project.preview}
              image={project.previewImage}
              label={urlHost(project.visitUrl)}
            />
          </div>
          {project.disclaimer && (
            <p className="mt-3 flex items-start gap-1.5 font-mono text-[10px] leading-relaxed text-subtle">
              <Info className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
              {project.disclaimer}
            </p>
          )}
        </Reveal>

        {/* Additional product screenshots */}
        {project.gallery && project.gallery.length > 0 && (
          <Reveal delay={0.1} className="mt-6">
            <div className={project.gallery.length > 1 ? 'grid gap-4 sm:grid-cols-2' : 'grid gap-4'}>
              {project.gallery.map((shot) => (
                <figure key={shot.src}>
                  <ScreenshotPreview image={shot} label={shot.alt} bare />
                  {shot.caption && (
                    <figcaption className="mt-2 font-mono text-[10px] leading-relaxed text-subtle">
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </Reveal>
        )}

        {/* Overview */}
        <section aria-labelledby="case-overview" className="mt-16">
          <Reveal>
            <BlockHeading id="case-overview" index="01" title="Project Overview" />
            <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-muted">{project.overview}</p>
          </Reveal>
        </section>

        {/* Problem & solution */}
        {(project.problem || project.solution) && (
          <section aria-labelledby="case-problem" className="mt-14">
            <Reveal>
              <BlockHeading id="case-problem" index="02" title="Problem & Solution" />
            </Reveal>
            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              {project.problem && (
                <Reveal delay={0.06}>
                  <div className="h-full rounded-xl border border-line bg-surface/50 p-5">
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-subtle">
                      The Problem
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{project.problem}</p>
                  </div>
                </Reveal>
              )}
              {project.solution && (
                <Reveal delay={0.12}>
                  <div className="h-full rounded-xl border border-accent/25 bg-accent/[0.05] p-5">
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent2">
                      The Solution
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/85">{project.solution}</p>
                  </div>
                </Reveal>
              )}
            </div>
          </section>
        )}

        {/* Key features */}
        <section aria-labelledby="case-features" className="mt-14">
          <Reveal>
            <BlockHeading id="case-features" index="03" title="Key Features" />
          </Reveal>
          <ul className="mt-5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {project.features.map((feature, index) => (
              <Reveal key={feature} delay={0.02 + Math.min(index, 8) * 0.02} y={12}>
                <li className="flex items-start gap-2.5 text-sm leading-snug text-muted">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent2" aria-hidden="true" />
                  {feature}
                </li>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* Technology stack */}
        <section aria-labelledby="case-tech" className="mt-14">
          <Reveal>
            <BlockHeading id="case-tech" index="04" title="Technology Stack" />
          </Reveal>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.techStack.map((group, index) => (
              <Reveal key={group.label} delay={0.04 + index * 0.04}>
                <div className="h-full rounded-xl border border-line bg-surface/50 p-4">
                  <h3 className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                    <Layers className="h-3 w-3 text-accent2" aria-hidden="true" />
                    {group.label}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <TechBadge key={item} name={item} />
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Architecture */}
        {project.hasArchitecture && (
          <section aria-labelledby="case-architecture" className="mt-14">
            <Reveal>
              <BlockHeading id="case-architecture" index="05" title="Architecture" />
            </Reveal>
            <Reveal delay={0.08} className="mt-5">
              <ArchitectureDiagram />
            </Reveal>
          </section>
        )}

        {/* Contributions & engineering */}
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          <section aria-labelledby="case-contributions">
            <Reveal>
              <BlockHeading id="case-contributions" index="06" title="Contributions" />
            </Reveal>
            <Reveal delay={0.06}>
              <ul className="mt-5 space-y-3 rounded-xl border border-line bg-surface/50 p-5">
                {project.contributions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                    <span
                      aria-hidden="true"
                      className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent2"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>

          <section aria-labelledby="case-engineering">
            <Reveal>
              <BlockHeading id="case-engineering" index="07" title="Engineering Notes" />
            </Reveal>
            <Reveal delay={0.06}>
              <ol className="mt-5 space-y-3 rounded-xl border border-line bg-surface/50 p-5">
                {project.engineering.map((item, index) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-0.5 font-mono text-[10px] text-accent2">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            </Reveal>
          </section>
        </div>

        {/* Prev / next navigation */}
        <nav aria-label="More case studies" className="mt-16 border-t border-line pt-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              to={`/projects/${previous.slug}`}
              className="group rounded-xl border border-line bg-surface/50 p-5 transition-colors duration-300 hover:border-accent/40"
            >
              <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" aria-hidden="true" />
                Previous Project
              </span>
              <span className="mt-2 block font-display text-lg font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent2">
                {previous.name}
              </span>
              <span className="mt-0.5 block text-xs text-muted">{previous.tagline}</span>
            </Link>
            <Link
              to={`/projects/${next.slug}`}
              className="group rounded-xl border border-line bg-surface/50 p-5 text-right transition-colors duration-300 hover:border-accent/40"
            >
              <span className="flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                Next Project
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
              <span className="mt-2 block font-display text-lg font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent2">
                {next.name}
              </span>
              <span className="mt-0.5 block text-xs text-muted">{next.tagline}</span>
            </Link>
          </div>
          <div className="mt-6 flex justify-center">
            <a
              href="/#projects"
              onClick={(event) => {
                event.preventDefault();
                navigate('/', { state: { scrollTo: 'projects' } });
              }}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-surface/70 px-4 text-sm font-medium text-foreground transition-colors duration-300 hover:border-accent/50"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Projects
            </a>
          </div>
        </nav>
      </div>
    </article>
  );
}
